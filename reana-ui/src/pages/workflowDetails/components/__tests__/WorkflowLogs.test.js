/*
  -*- coding: utf-8 -*-

  This file is part of REANA.
  Copyright (C) 2026 CERN.

  REANA is free software; you can redistribute it and/or modify it
  under the terms of the MIT License; see LICENSE file for more details.
*/

import { render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes, useLocation } from "react-router-dom";

import { parseLogs } from "~/util";
import WorkflowLogs from "../WorkflowLogs";

const mockScrollToIndex = jest.fn();

jest.mock("@tanstack/react-virtual", () => ({
  useVirtualizer: ({ count }) => ({
    getTotalSize: () => count * 28,
    getVirtualItems: () =>
      Array.from({ length: count }, (_, index) => ({
        index,
        key: index + 1,
        size: 28,
        start: index * 28,
      })),
    scrollToIndex: mockScrollToIndex,
  }),
}));

let mockState = {};
const mockDispatch = jest.fn();

jest.mock("react-redux", () => ({
  useDispatch: () => mockDispatch,
  useSelector: (selector) => selector(mockState),
}));

const WORKFLOW_ID = "wf-1";
const JOB_UUID = "3c1d7e2a-5b8f-4a6e-9d0c-1f2e3a4b5c6d";
const OTHER_JOB_UUID = "9f8e7d6c-5b4a-4392-8170-6f5e4d3c2b1a";
const BACKEND_JOB_ID = "job-abc";
const COMPONENT_NAME = "dask-scheduler";

// Build 42 uniquely-labelled lines so assertions can prove which entry is rendered.
function makeLogs(prefix) {
  return (
    Array.from({ length: 42 }, (_, i) => `${prefix}: line ${i + 1}`).join(
      "\n",
    ) + "\n"
  );
}

function makeJob(overrides) {
  return {
    id: JOB_UUID,
    job_name: null,
    status: "finished",
    compute_backend: null,
    backend_job_id: null,
    docker_img: null,
    cmd: null,
    logs: null,
    started_at: null,
    finished_at: null,
    ...overrides,
  };
}

// Build the Redux state from a reply of the logs endpoint.
function stateFromReply(logs) {
  return {
    details: {
      loadingDetails: false,
      details: {
        [WORKFLOW_ID]: {
          logs: parseLogs({
            workflow_logs: null,
            job_logs: [],
            service_logs: {},
            engine_specific: null,
            ...logs,
          }),
        },
      },
    },
  };
}

function CurrentLocation() {
  const location = useLocation();
  return (
    <span data-testid="location">{`${location.pathname}${location.hash}`}</span>
  );
}

// Two jobs: "job-abc" is first, "job-other" is last (and therefore the default
// fallback when no valid URL param is present). If the component ignores the
// :job param and falls back to the default, "job-other" content appears instead
// of "job-abc" content, failing the text assertion below.
const JOB_STATE = stateFromReply({
  job_logs: [
    makeJob({
      id: JOB_UUID,
      backend_job_id: BACKEND_JOB_ID,
      job_name: "step-1",
      logs: makeLogs("job-abc"),
      compute_backend: "kubernetes",
      docker_img: "python:3.11",
      cmd: "python script.py",
    }),
    makeJob({
      id: OTHER_JOB_UUID,
      backend_job_id: "job-other",
      job_name: "step-2",
      logs: makeLogs("job-other"),
      compute_backend: "kubernetes",
      docker_img: "python:3.11",
      cmd: "python other.py",
    }),
  ],
});

// Two components: "other-component" is first (the normalisation fallback when
// no valid URL param is present), "dask-scheduler" is second (the URL target).
// If the component ignores :component and navigates to the first entry,
// "other-component" content appears instead, failing the text assertion below.
const SERVICE_STATE = stateFromReply({
  service_logs: {
    dask: [
      {
        component: "other-component",
        pod: "dask-other",
        pod_uid: null,
        content: makeLogs("other-component"),
      },
      {
        component: COMPONENT_NAME,
        pod: "dask-scheduler-pod",
        pod_uid: null,
        content: makeLogs("dask-scheduler"),
      },
    ],
  },
});

function renderJobLogs(entry, { engine = false } = {}) {
  const workflow = { id: WORKFLOW_ID, status: "finished", services: [] };
  return render(
    <MemoryRouter initialEntries={[entry]}>
      <Routes>
        <Route
          path="/workflows/:id/:tab/:job?"
          element={
            <>
              <WorkflowLogs workflow={workflow} engine={engine} />
              <CurrentLocation />
            </>
          }
        />
      </Routes>
    </MemoryRouter>,
  );
}

function renderServiceLogs(entry) {
  const workflow = {
    id: WORKFLOW_ID,
    status: "finished",
    services: ["dask"],
  };
  return render(
    <MemoryRouter initialEntries={[entry]}>
      <Routes>
        <Route
          path="/workflows/:id/:tab/:job?"
          element={
            <>
              <WorkflowLogs workflow={workflow} service />
              <CurrentLocation />
            </>
          }
        />
      </Routes>
    </MemoryRouter>,
  );
}

beforeEach(() => {
  mockScrollToIndex.mockClear();
  mockDispatch.mockClear();
});

test("job-logs/:uuid#L42 — correct job is selected and line 42 is highlighted", async () => {
  mockState = JOB_STATE;
  renderJobLogs(`/workflows/${WORKFLOW_ID}/job-logs/${JOB_UUID}#L42`);

  await waitFor(() =>
    expect(mockScrollToIndex).toHaveBeenCalledWith(41, { align: "start" }),
  );
  expect(
    screen.getByLabelText("Clear log line selection from line 42")
      .parentElement,
  ).toHaveClass("selected");

  // Unique text from job-abc's logs proves the :job param drove selection,
  // not the default fallback (which would show "job-other: line 42").
  expect(screen.getByText("job-abc: line 42")).toBeInTheDocument();
});

test("job-logs#L42 (no :job param) — defaults to last job and highlights line 42", async () => {
  mockState = JOB_STATE;
  // No :job segment — JobLogs falls back to allJobs.at(-1), which is "job-other".
  renderJobLogs(`/workflows/${WORKFLOW_ID}/job-logs#L42`);

  await waitFor(() =>
    expect(mockScrollToIndex).toHaveBeenCalledWith(41, { align: "start" }),
  );
  expect(
    screen.getByLabelText("Clear log line selection from line 42")
      .parentElement,
  ).toHaveClass("selected");
  // "job-other" is the default (last) job; if selection were driven by position
  // rather than the URL, "job-abc" (first) would appear here instead.
  expect(screen.getByText("job-other: line 42")).toBeInTheDocument();
});

test("job-logs/unknown#L42 — falls back to default job and preserves line anchor", async () => {
  mockState = JOB_STATE;
  renderJobLogs(`/workflows/${WORKFLOW_ID}/job-logs/unknown#L42`);

  await waitFor(() =>
    expect(screen.getByTestId("location")).toHaveTextContent(
      `/workflows/${WORKFLOW_ID}/job-logs/${OTHER_JOB_UUID}#L42`,
    ),
  );
  await waitFor(() =>
    expect(mockScrollToIndex).toHaveBeenCalledWith(41, { align: "start" }),
  );
  expect(
    screen.getByLabelText("Clear log line selection from line 42")
      .parentElement,
  ).toHaveClass("selected");
  expect(screen.getByText("job-other: line 42")).toBeInTheDocument();
});

test("job-logs/:backend_job_id#L42 — legacy link selects the job and moves to its UUID", async () => {
  mockState = JOB_STATE;
  renderJobLogs(`/workflows/${WORKFLOW_ID}/job-logs/${BACKEND_JOB_ID}#L42`);

  await waitFor(() =>
    expect(screen.getByTestId("location")).toHaveTextContent(
      `/workflows/${WORKFLOW_ID}/job-logs/${JOB_UUID}#L42`,
    ),
  );
  await waitFor(() =>
    expect(mockScrollToIndex).toHaveBeenCalledWith(41, { align: "start" }),
  );
  expect(screen.getByText("job-abc: line 42")).toBeInTheDocument();
});

test("job-logs — steps are listed in the order of the reply", () => {
  mockState = stateFromReply({
    job_logs: [
      makeJob({ id: "uuid-3", job_name: "zeta" }),
      makeJob({ id: "uuid-1", job_name: "alpha" }),
      makeJob({ id: "uuid-2", job_name: "mu" }),
    ],
  });
  renderJobLogs(`/workflows/${WORKFLOW_ID}/job-logs`);

  expect(
    screen.getAllByRole("option").map((option) => option.textContent),
  ).toEqual(["zeta", "alpha", "mu"]);
});

describe("jobs with missing or repeated backend job IDs", () => {
  const STATE = stateFromReply({
    job_logs: [
      makeJob({ id: "uuid-none", job_name: "none", logs: "no backend id" }),
      makeJob({
        id: "uuid-dup-1",
        job_name: "dup-1",
        backend_job_id: "dup",
        logs: "first duplicate",
      }),
      makeJob({
        id: "uuid-dup-2",
        job_name: "dup-2",
        backend_job_id: "dup",
        logs: "second duplicate",
      }),
    ],
  });

  test.each([
    ["uuid-none", "no backend id"],
    ["uuid-dup-1", "first duplicate"],
    ["uuid-dup-2", "second duplicate"],
  ])("job-logs/%s selects its own job", (jobId, content) => {
    mockState = STATE;
    renderJobLogs(`/workflows/${WORKFLOW_ID}/job-logs/${jobId}`);

    expect(screen.getByText(content)).toBeInTheDocument();
    expect(screen.getByTestId("location")).toHaveTextContent(
      `/workflows/${WORKFLOW_ID}/job-logs/${jobId}`,
    );
  });

  test("a repeated backend job ID selects the first job carrying it", async () => {
    mockState = STATE;
    renderJobLogs(`/workflows/${WORKFLOW_ID}/job-logs/dup`);

    await waitFor(() =>
      expect(screen.getByTestId("location")).toHaveTextContent(
        `/workflows/${WORKFLOW_ID}/job-logs/uuid-dup-1`,
      ),
    );
    expect(screen.getByText("first duplicate")).toBeInTheDocument();
  });

  test("every job has its own entry in the step list", () => {
    mockState = STATE;
    renderJobLogs(`/workflows/${WORKFLOW_ID}/job-logs/uuid-none`);

    expect(
      screen.getAllByRole("option").map((option) => option.textContent),
    ).toEqual(["none", "dup-1", "dup-2"]);
  });
});

test("job-logs — null job details render without the text null", () => {
  mockState = stateFromReply({
    job_logs: [makeJob({ id: JOB_UUID, status: "queued" })],
  });
  const { container } = renderJobLogs(
    `/workflows/${WORKFLOW_ID}/job-logs/${JOB_UUID}`,
  );

  // The job name falls back to the job UUID.
  expect(screen.getByRole("option")).toHaveTextContent(JOB_UUID);
  expect(screen.getByText("queued")).toBeInTheDocument();
  expect(container).not.toHaveTextContent(/null|undefined/);
});

test("engine-logs — null engine logs show the information message", () => {
  mockState = stateFromReply({ workflow_logs: null });
  const { container } = renderJobLogs(`/workflows/${WORKFLOW_ID}/engine-logs`, {
    engine: true,
  });

  expect(
    screen.getByText(
      "There are no workflow engine logs for this execution run.",
    ),
  ).toBeInTheDocument();
  expect(container).not.toHaveTextContent(/null|undefined/);
});

test("service-logs/:component#L42 — correct component is selected and line 42 is highlighted", async () => {
  mockState = SERVICE_STATE;
  renderServiceLogs(
    `/workflows/${WORKFLOW_ID}/service-logs/${COMPONENT_NAME}#L42`,
  );

  await waitFor(() =>
    expect(mockScrollToIndex).toHaveBeenCalledWith(41, { align: "start" }),
  );
  expect(
    screen.getByLabelText("Clear log line selection from line 42")
      .parentElement,
  ).toHaveClass("selected");

  // Unique text from dask-scheduler's logs proves the :component param drove
  // selection, not the normalisation fallback (which would show "other-component: line 42").
  expect(screen.getByText("dask-scheduler: line 42")).toBeInTheDocument();
});

test("service-logs#L42 — normalizes to first component and preserves line anchor", async () => {
  mockState = SERVICE_STATE;
  renderServiceLogs(`/workflows/${WORKFLOW_ID}/service-logs#L42`);

  await waitFor(() =>
    expect(screen.getByTestId("location")).toHaveTextContent(
      `/workflows/${WORKFLOW_ID}/service-logs/other-component#L42`,
    ),
  );
  await waitFor(() =>
    expect(mockScrollToIndex).toHaveBeenCalledWith(41, { align: "start" }),
  );
  expect(
    screen.getByLabelText("Clear log line selection from line 42")
      .parentElement,
  ).toHaveClass("selected");
  expect(screen.getByText("other-component: line 42")).toBeInTheDocument();
});

test("service-logs/other-component#L42 — first component selected explicitly and line 42 is highlighted", async () => {
  mockState = SERVICE_STATE;
  // "other-component" is the first entry (the normalisation default), but here
  // it is reached via an explicit URL param rather than a fallback redirect.
  renderServiceLogs(
    `/workflows/${WORKFLOW_ID}/service-logs/other-component#L42`,
  );

  await waitFor(() =>
    expect(mockScrollToIndex).toHaveBeenCalledWith(41, { align: "start" }),
  );
  expect(
    screen.getByLabelText("Clear log line selection from line 42")
      .parentElement,
  ).toHaveClass("selected");
  // "dask-scheduler: line 42" must be absent — if the component ignored the
  // param and selected by index it could render the wrong entry.
  expect(screen.getByText("other-component: line 42")).toBeInTheDocument();
  expect(screen.queryByText("dask-scheduler: line 42")).not.toBeInTheDocument();
});

test("service-logs — components without names or pods remain selectable", async () => {
  mockState = stateFromReply({
    service_logs: {
      dask: [
        { component: null, pod: null, pod_uid: null, content: "first" },
        { component: null, pod: "dask-pod", pod_uid: null, content: "second" },
      ],
    },
  });
  const { container } = renderServiceLogs(
    `/workflows/${WORKFLOW_ID}/service-logs`,
  );

  await waitFor(() =>
    expect(screen.getByTestId("location")).toHaveTextContent(
      `/workflows/${WORKFLOW_ID}/service-logs/1`,
    ),
  );
  expect(screen.getByText("first")).toBeInTheDocument();
  expect(
    screen.getAllByRole("option").map((option) => option.textContent),
  ).toEqual(["unknown", "dask-pod"]);
  expect(container).not.toHaveTextContent(/null|undefined/);
});

test("service-logs/:pod — a component without a name is selected by its pod", async () => {
  mockState = stateFromReply({
    service_logs: {
      dask: [
        { component: null, pod: null, pod_uid: null, content: "first" },
        { component: null, pod: "dask-pod", pod_uid: null, content: "second" },
      ],
    },
  });
  renderServiceLogs(`/workflows/${WORKFLOW_ID}/service-logs/dask-pod`);

  expect(screen.getByText("second")).toBeInTheDocument();
  expect(screen.getByTestId("location")).toHaveTextContent(
    `/workflows/${WORKFLOW_ID}/service-logs/dask-pod`,
  );
});

describe("service components sharing a name", () => {
  const STATE = stateFromReply({
    service_logs: {
      dask: [
        {
          component: "scheduler",
          pod: "scheduler",
          pod_uid: "uid-1",
          content: "first scheduler",
        },
        {
          component: "scheduler",
          pod: "scheduler",
          pod_uid: "uid-2",
          content: "second scheduler",
        },
        {
          component: "scheduler",
          pod: "scheduler",
          pod_uid: null,
          content: "legacy scheduler",
        },
      ],
    },
  });

  test.each([
    ["uid-1", "first scheduler"],
    ["uid-2", "second scheduler"],
    ["3", "legacy scheduler"],
  ])("service-logs/%s selects its own component", (componentId, content) => {
    mockState = STATE;
    renderServiceLogs(`/workflows/${WORKFLOW_ID}/service-logs/${componentId}`);

    expect(screen.getByText(content)).toBeInTheDocument();
    expect(screen.getByTestId("location")).toHaveTextContent(
      `/workflows/${WORKFLOW_ID}/service-logs/${componentId}`,
    );
  });

  test("a shared name selects the first component carrying it", async () => {
    mockState = STATE;
    renderServiceLogs(`/workflows/${WORKFLOW_ID}/service-logs/scheduler#L1`);

    await waitFor(() =>
      expect(screen.getByTestId("location")).toHaveTextContent(
        `/workflows/${WORKFLOW_ID}/service-logs/uid-1#L1`,
      ),
    );
    expect(screen.getByText("first scheduler")).toBeInTheDocument();
  });
});
