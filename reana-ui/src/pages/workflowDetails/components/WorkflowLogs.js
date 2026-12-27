/*
	-*- coding: utf-8 -*-

	This file is part of REANA.
	Copyright (C) 2019, 2020, 2022, 2023, 2024, 2025, 2026 CERN.

  REANA is free software; you can redistribute it and/or modify it
  under the terms of the MIT License; see LICENSE file for more details.
*/

import { useEffect, useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import PropTypes from "prop-types";
import { useDispatch, useSelector } from "react-redux";
import { Icon, Dropdown, Label, Loader, Message } from "semantic-ui-react";

import { fetchWorkflowLogs } from "~/actions";
import { NON_FINISHED_STATUSES } from "~/config";
import { statusMapping } from "~/util";
import { getWorkflowLogs, loadingDetails } from "~/selectors";
import { LogViewer, TooltipIfTruncated } from "~/components";

import styles from "./WorkflowLogs.module.scss";

function EngineLogs({ logs, workflowStatus }) {
  const isExecuting = NON_FINISHED_STATUSES.includes(workflowStatus);
  return logs ? (
    <LogViewer logs={logs} className={styles.logs} />
  ) : (
    <Message
      icon="info circle"
      content={
        isExecuting
          ? "The workflow engine logs will be available after the workflow run finishes."
          : "There are no workflow engine logs for this execution run."
      }
      info
    />
  );
}

EngineLogs.propTypes = {
  logs: PropTypes.string.isRequired,
  workflowStatus: PropTypes.string.isRequired,
};

function componentName(component) {
  return component?.component ?? component?.pod ?? null;
}

// Identify a service component in the URL by its name, falling back to its pod
// name, and to its pod UID or its position when several components share the
// name, such as a scheduler that was replaced, or when it has none.
export function componentId(components, index) {
  const name = componentName(components[index]);
  const isUnique =
    name !== null &&
    components.filter((component) => componentName(component) === name)
      .length === 1;
  return isUnique ? name : (components[index]?.pod_uid ?? String(index + 1));
}

// Find the component of a URL, accepting the name of components that share it
// for links written before they were told apart.
export function findComponentIndex(components, param) {
  const index = components.findIndex(
    (_, i) => componentId(components, i) === param,
  );
  return index >= 0
    ? index
    : components.findIndex((component) => componentName(component) === param);
}

// The ui currently handles only Dask service logs, but this component can be extended to handle other services in the future.
// UI design should be changed to allow for multiple services to be displayed at once if another service is introduced.
function ServiceLogs({ isDask, components, workflowStatus }) {
  const isExecuting = NON_FINISHED_STATUSES.includes(workflowStatus);
  const hasComponents = Array.isArray(components) && components.length > 0;
  // start empty to avoid reading components[0] before data arrives
  const [selectedComponentIndex, setSelectedComponentIndex] = useState("");
  const { id: workflowId, job: componentFromPath } = useParams();
  const navigate = useNavigate();
  const { hash } = useLocation();
  const serviceLogsPath = `/workflows/${workflowId}/service-logs`;

  // Keep dropdown selection and URL in sync (must run before any early return to satisfy hooks rule)
  useEffect(() => {
    if (!isDask || isExecuting) return;
    if (!hasComponents) {
      if (selectedComponentIndex !== "") setSelectedComponentIndex("");
      if (componentFromPath) {
        navigate(serviceLogsPath, { replace: true });
      }
      return;
    }
    if (componentFromPath) {
      const idx = findComponentIndex(components, componentFromPath);
      if (idx >= 0) {
        const canonicalId = componentId(components, idx);
        if (canonicalId !== componentFromPath) {
          navigate(
            `${serviceLogsPath}/${encodeURIComponent(canonicalId)}${hash}`,
            { replace: true },
          );
          return;
        }
        if (String(idx) !== selectedComponentIndex) {
          setSelectedComponentIndex(String(idx));
        }
        return;
      }
    }
    // Standardize URL to first component when missing/invalid
    navigate(
      `${serviceLogsPath}/${encodeURIComponent(componentId(components, 0))}${hash}`,
      { replace: true },
    );
  }, [
    isDask,
    isExecuting,
    hasComponents,
    components,
    componentFromPath,
    serviceLogsPath,
    hash,
    navigate,
    selectedComponentIndex,
  ]);

  if (!isDask) {
    return (
      <Message
        icon="info circle"
        content={"The service logs are only available for Dask workflows."}
        info
      />
    );
  }

  if (isExecuting) {
    return (
      <Message
        icon="info circle"
        content={
          "The service logs will be available after the workflow run finishes."
        }
        info
      />
    );
  }

  if (!hasComponents) {
    return (
      <Message
        icon="info circle"
        content={"No service logs were captured for this workflow."}
        info
      />
    );
  }

  const dropdownOptions = components.map((component, index) => ({
    key: String(index),
    text: component?.component ?? component?.pod ?? "unknown",
    icon: {
      name: "dot circle outline",
      size: "small",
      color: "green",
    },
    value: String(index),
  }));

  return (
    <>
      <section className={styles["step-info"]}>
        <div className={styles["step-dropdown"]}>
          <Label size="large" className={styles["step-label"]}>
            Component
          </Label>
          <Dropdown
            placeholder="Select a component"
            search
            selection
            options={dropdownOptions}
            value={selectedComponentIndex}
            onChange={(_, { value }) => {
              setSelectedComponentIndex(value);
              const selectedId = componentId(components, Number(value));
              navigate(`${serviceLogsPath}/${encodeURIComponent(selectedId)}`, {
                replace: false,
              });
            }}
            className={styles.dropdown}
          />
        </div>
      </section>
      {components?.[selectedComponentIndex]?.content ? (
        <LogViewer
          key={selectedComponentIndex}
          logs={components[selectedComponentIndex].content}
          className={styles.logs}
        />
      ) : (
        <Message
          icon="info circle"
          content="There are no service logs to display for the selected component."
          info
        />
      )}
    </>
  );
}

ServiceLogs.propTypes = {
  isDask: PropTypes.bool.isRequired,
  components: PropTypes.arrayOf(
    PropTypes.shape({
      component: PropTypes.string,
      pod: PropTypes.string,
      pod_uid: PropTypes.string,
      content: PropTypes.string,
    }),
  ).isRequired,
  workflowStatus: PropTypes.string.isRequired,
};

/**
 * Find the job selected by the `:job` URL segment. Links select jobs by their
 * UUID; older links selected them by their backend job ID, which may be
 * missing or repeated, so fall back to the first job carrying it.
 */
export function findJob(jobs, jobParam) {
  if (!jobParam) return undefined;
  return (
    jobs.find((job) => job.id === jobParam) ??
    jobs.find((job) => job.backend_job_id === jobParam)
  );
}

function JobLogs({ logs }) {
  const { id: workflowId, job: jobFromPath } = useParams();
  const navigate = useNavigate();
  const { hash } = useLocation();
  const jobLogsPath = `/workflows/${workflowId}/job-logs`;

  // Pick a reasonable default job
  const defaultJob =
    logs.find((job) => job.status === "failed") ??
    logs.find((job) => job.status === "running") ??
    logs.at(-1);
  const jobFromUrl = findJob(logs, jobFromPath);
  const log = jobFromUrl ?? defaultJob;

  // Keep the URL on the job UUID: rewrite links selecting a job by its
  // backend job ID, and send unknown jobs to the default one.
  useEffect(() => {
    if (!jobFromPath || !logs.length) return;
    const target = jobFromUrl ?? defaultJob;
    if (target.id !== jobFromPath) {
      navigate(`${jobLogsPath}/${target.id}${hash}`, { replace: true });
    }
  }, [jobFromPath, jobFromUrl, defaultJob, logs, jobLogsPath, hash, navigate]);

  const steps = logs.map((job) => ({
    key: job.id,
    text: job.job_name ?? job.id,
    icon: {
      name: "dot circle outline",
      size: "small",
      color: statusMapping[job.status]?.color,
    },
    value: job.id,
  }));

  return (
    <>
      <section className={styles["step-info"]}>
        <div className={styles["step-dropdown"]}>
          <Label size="large" className={styles["step-label"]}>
            Step
          </Label>
          <Dropdown
            placeholder="Select a workflow step"
            search
            selection
            options={steps}
            value={log?.id}
            onChange={(_, { value }) => {
              // Build new path with the job UUID as a part of the URL
              const path = value ? `${jobLogsPath}/${value}` : jobLogsPath;
              navigate(path, { replace: false });
            }}
            className={styles.dropdown}
          />
        </div>
        {log && (
          <div className={styles["step-tags"]}>
            <Label basic color={statusMapping[log.status]?.color}>
              {log.status}
              {log.duration && (
                <span className={styles["step-duration"]}>
                  {" "}
                  {statusMapping[log.status]?.preposition} {log.duration}
                </span>
              )}
            </Label>
            {log.compute_backend && (
              <Label>
                <Icon name="cloud" />
                {log.compute_backend}
              </Label>
            )}
            {log.docker_img && (
              <TooltipIfTruncated tooltip={log.docker_img}>
                <Label className={styles.long}>
                  <Icon name="docker" />
                  {log.docker_img}
                </Label>
              </TooltipIfTruncated>
            )}
            {log.cmd && (
              <TooltipIfTruncated tooltip={log.cmd}>
                <Label className={styles.long}>
                  <Icon name="dollar" />
                  {log.cmd}
                </Label>
              </TooltipIfTruncated>
            )}
          </div>
        )}
      </section>
      {log && (
        <LogViewer key={log.id} logs={log.logs ?? ""} className={styles.logs} />
      )}
    </>
  );
}

const jobLogPropType = PropTypes.shape({
  id: PropTypes.string.isRequired,
  job_name: PropTypes.string,
  status: PropTypes.string.isRequired,
  compute_backend: PropTypes.string,
  backend_job_id: PropTypes.string,
  docker_img: PropTypes.string,
  cmd: PropTypes.string,
  logs: PropTypes.string,
  started_at: PropTypes.string,
  finished_at: PropTypes.string,
  duration: PropTypes.string,
});

JobLogs.propTypes = {
  logs: PropTypes.arrayOf(jobLogPropType).isRequired,
};

export default function WorkflowLogs({
  workflow,
  engine = false,
  service = false,
}) {
  const dispatch = useDispatch();
  const loading = useSelector(loadingDetails);
  const logs = useSelector(getWorkflowLogs(workflow.id));
  const engineLogs = logs.engineLogs ?? "";
  const jobLogs = logs.jobLogs ?? [];
  const serviceLogs = logs.serviceLogs ?? {};

  useEffect(() => {
    dispatch(fetchWorkflowLogs(workflow.id));
  }, [dispatch, workflow]);

  return loading ? (
    <Loader active inline="centered" />
  ) : engine ? (
    <EngineLogs workflowStatus={workflow.status} logs={engineLogs} />
  ) : service ? (
    <ServiceLogs
      isDask={workflow.services.length > 0}
      workflowStatus={workflow.status}
      components={Object.values(serviceLogs)[0] ?? []}
    />
  ) : (
    <JobLogs logs={jobLogs} />
  );
}

WorkflowLogs.propTypes = {
  workflow: PropTypes.object.isRequired,
  engine: PropTypes.bool,
  service: PropTypes.bool,
};
