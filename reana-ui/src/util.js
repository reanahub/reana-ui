/*
  -*- coding: utf-8 -*-

  This file is part of REANA.
  Copyright (C) 2020, 2021, 2022, 2023, 2024, 2025, 2026 CERN.

  REANA is free software; you can redistribute it and/or modify it
  under the terms of the MIT License; see LICENSE file for more details.
*/
import { sortBy } from "lodash";
import Mime from "mime/Mime";
import otherMimeTypes from "mime/types/other";
import standardMimeTypes from "mime/types/standard";
import moment from "moment";
import queryString from "query-string";

/**
 * Mapping between workflow statuses and colors and icons.
 */
export const statusMapping = {
  finished: { icon: "check circle", color: "green", preposition: "in" },
  running: { icon: "spinner", color: "blue", preposition: "for" },
  failed: { icon: "delete", color: "red", preposition: "after" },
  created: { icon: "file outline", color: "violet" },
  stopped: {
    icon: "stop circle outline",
    color: "yellow",
    preposition: "after",
  },
  queued: { icon: "hourglass outline", color: "teal" },
  pending: { icon: "hourglass half", color: "teal" },
  deleted: { icon: "eraser", color: "grey" },
};

/**
 * Mapping between health statuses and Semantic-UI colors.
 */
export const healthMapping = {
  healthy: "green",
  warning: "brown",
  critical: "red",
};

function ensureTerminalPunctuation(message) {
  return /[.!?]$/.test(message) ? message : `${message}.`;
}

/**
 * Format validation warnings returned by the launch endpoint.
 * @param {Array|Object} validationWarnings Structured or legacy warnings.
 * @returns {String[]} Human-readable warning messages.
 */
export function formatValidationWarnings(validationWarnings) {
  if (Array.isArray(validationWarnings)) {
    return validationWarnings
      .map((warning) => {
        if (typeof warning === "string") return warning;
        if (!warning || typeof warning !== "object") {
          return JSON.stringify(warning) ?? String(warning);
        }

        const warningMessage = warning.message || warning.code;
        if (!warningMessage) return JSON.stringify(warning);
        const message = String(warningMessage).trim();
        if (!warning.path || message.includes(warning.path)) return message;

        const punctuation = message.match(/[.!?]$/)?.[0] || ".";
        return `${message.replace(/[.!?]$/, "")} (at ${warning.path})${punctuation}`;
      })
      .map(ensureTerminalPunctuation);
  }

  if (!validationWarnings || typeof validationWarnings !== "object") {
    return [];
  }

  return Object.entries(validationWarnings)
    .map(([key, value]) => {
      if (key === "additional_properties" && Array.isArray(value)) {
        const properties = value
          .map((additionalProperty) => {
            if (typeof additionalProperty === "string") {
              return additionalProperty;
            }
            if (!additionalProperty?.property) return null;
            return `${additionalProperty.property}${
              additionalProperty.path ? ` (at ${additionalProperty.path})` : ""
            }`;
          })
          .filter(Boolean)
          .join(", ");
        return `Unexpected properties found in the REANA specification: ${properties}.`;
      }

      const values = Array.isArray(value) ? value : [value];
      const formattedValue = values
        .map((item) => {
          if (item && typeof item === "object") {
            return item.message || item.code || JSON.stringify(item);
          }
          return String(item);
        })
        .join(", ");
      return `${key}: ${formattedValue}`;
    })
    .map(ensureTerminalPunctuation);
}

/**
 * Parses API data into displayable data
 */
export function parseWorkflows(workflows) {
  if (!Array.isArray(workflows)) return [];
  // Convert array into object to avoid traversing the whole array.
  workflows = workflows.reduce((obj, workflow) => {
    const info = workflow.name.split(".");
    workflow.name = info.shift();
    workflow.run = info.join(".");
    const progress = workflow.progress.finished;
    const total = workflow.progress.total;
    const running = workflow.progress.running;
    const failed = workflow.progress.failed;
    workflow.completed = typeof progress === "object" ? progress.total : 0;
    workflow.total = total.total;
    workflow.running = typeof running === "object" ? running.total : 0;
    workflow.failed = typeof failed === "object" ? failed.total : 0;
    workflow.launcherURL = workflow.launcher_url;
    workflow.ownerEmail = workflow.owner_email;
    workflow.sharedWith = workflow.shared_with ?? [];
    workflow = parseWorkflowDates(workflow);

    obj[workflow.id] = workflow;
    return obj;
  }, {});

  return workflows;
}

/**
 * Parses workflow's retention rules.
 */
export function parseWorkflowRetentionRules(retentionRules) {
  const getTimeBeforeExecution = (applyOn, currentTime) => {
    const diff = moment.duration(applyOn.diff(currentTime));
    if (diff.asDays() < 1) {
      return "soon";
    }
    // change rounding so that we always show a conservative (rounded down) estimate
    // of how much time is remaining before the execution of the rule
    let prevRounding = moment.relativeTimeRounding();
    moment.relativeTimeRounding(Math.floor);
    const thresholds = { d: 7, w: 5, M: 12 };
    const timeBeforeExecution = diff.humanize(true, thresholds);
    // restore rounding behaviour
    moment.relativeTimeRounding(prevRounding);
    return timeBeforeExecution;
  };

  if (!Array.isArray(retentionRules)) return [];
  const currentTime = moment.now();
  return sortBy(
    retentionRules.map(
      ({ apply_on, retention_days, status, workspace_files }) => {
        const applyOn = apply_on ? moment(apply_on) : null;
        const timeBeforeExecution = applyOn
          ? getTimeBeforeExecution(applyOn, currentTime)
          : null;
        return {
          applyOn: applyOn ? applyOn.format("YYYY-MM-DDTHH:mm:ss") : null,
          timeBeforeExecution,
          retentionDays: retention_days,
          workspaceFiles: workspace_files,
          status,
          created: status === "created",
          active: status === "active",
          inactive: status === "inactive",
          pending: status === "pending",
          applied: status === "applied",
        };
      },
    ),
    [({ retentionDays }) => retentionDays],
  );
}

/**
 * Format a given time duration.
 */
export function formatDuration(duration) {
  if (duration == null) {
    // the function accepts nullish values so that the result of `getDuration`
    // can be passed directly to `formatDuration`
    return null;
  }
  const durationMoment = moment.duration(duration);
  if (!durationMoment.isValid()) {
    return null;
  }
  let format;
  if (durationMoment.hours()) {
    format = "H[h] m[m] s[s]";
  } else if (durationMoment.minutes()) {
    format = "m [min] s [sec]";
  } else {
    format = "s [seconds]";
  }
  return moment.utc(durationMoment.valueOf()).format(format);
}

/**
 * Calculate the time delta between the start and the end of an event.
 * If the end time is not a valid date (e.g. null), the duration is calculated from the
 * beginning of the event up to the current time.
 */
export function getDuration(start, end) {
  const startMoment = moment.utc(start);
  if (startMoment.isValid()) {
    let endMoment = moment.utc(end);
    if (!endMoment.isValid()) {
      endMoment = moment.utc();
    }
    return moment.duration(endMoment.diff(startMoment));
  }
  return null;
}

/**
 * Parses workflows date info in a friendly way.
 */
export function parseWorkflowDates(workflow) {
  const createdMoment = moment.utc(workflow.created);
  const startedMoment = moment.utc(workflow.progress.run_started_at);
  const finishedMoment = moment.utc(workflow.progress.run_finished_at);
  const stoppedMoment = moment.utc(workflow.progress.run_stopped_at);
  // Mapping between workflow status and the end moment to use for calculating the duration
  // If the workflow has not terminated yet (running, queued, pending), the endMoment should not be
  // specified, and the current time will be used instead.
  const endMomentStatusMapping = {
    failed: finishedMoment,
    finished: finishedMoment,
    stopped: stoppedMoment,
    deleted: finishedMoment.isValid() ? finishedMoment : stoppedMoment,
  };
  workflow.createdDate = createdMoment.format("Do MMM YYYY HH:mm");
  workflow.startedDate = startedMoment.format("Do MMM YYYY HH:mm");
  workflow.finishedDate = finishedMoment.format("Do MMM YYYY HH:mm");
  workflow.friendlyCreated = moment
    .duration(-moment().diff(createdMoment))
    .humanize(true);
  if (startedMoment.isValid()) {
    workflow.friendlyStarted = moment
      .duration(-moment().diff(startedMoment))
      .humanize(true);
    if (finishedMoment.isValid()) {
      workflow.friendlyFinished = moment
        .duration(-moment().diff(finishedMoment))
        .humanize(true);
    }

    workflow.duration = formatDuration(
      getDuration(startedMoment, endMomentStatusMapping[workflow.status]),
    );
  }
  return workflow;
}

/**
 * Parses workflow logs.
 *
 * The server replies with an object whose `job_logs` is a list of jobs
 * ordered by creation time. Missing values are `null`, so fall back to empty
 * values here, and keep any job fields added by newer servers.
 */
export function parseLogs(logs) {
  const {
    workflow_logs: engineLogs,
    job_logs: jobLogs,
    service_logs: serviceLogs,
  } = logs ?? {};

  return {
    jobLogs: (jobLogs ?? []).map((job) => ({
      ...job,
      // Hide the duration of stopped jobs, because the job object does not
      // tell when the job (or the workflow) was stopped.
      duration:
        job.status === "stopped"
          ? null
          : formatDuration(getDuration(job.started_at, job.finished_at)),
    })),
    engineLogs: engineLogs ?? "",
    serviceLogs: serviceLogs ?? {},
  };
}

/**
 * Parses workflow files.
 */
export function parseFiles(files) {
  if (!Array.isArray(files)) return [];
  files.forEach((file) => {
    // TODO: Change on server side
    file["lastModified"] = file["last-modified"];
    delete file["last-modified"];
  });

  return files;
}

/**
 * Formats search input term.
 * @param {String} term Search term
 * @returns term format expected by the API.
 */
export function formatSearch(term) {
  return term ? JSON.stringify({ name: [term] }) : term;
}

/**
 * Format file size with human-readable units.
 * @param {Number} size File size in bytes.
 * @returns The formatted human-readable file size.
 */
export function formatFileSize(size, digits = 2) {
  if (size === 0) {
    return "0 Bytes";
  }

  const units = [
    "Bytes",
    "KiB",
    "MiB",
    "GiB",
    "TiB",
    "PiB",
    "EiB",
    "ZiB",
    "YiB",
  ];
  const k = 1024;

  const unitIndex = Math.floor(Math.log(Math.abs(size)) / Math.log(k));
  const convertedValue = Number((size / k ** unitIndex).toFixed(digits));
  return `${convertedValue} ${units[unitIndex]}`;
}

/**
 * Custom mapping between MIME types and file extensions.
 *
 * A local instance of `Mime` is initialized in the same way as the global `mime` mapping,
 * adding some additional custom MIME types needed by REANA.
 *
 * `mime.define(...)` is not used in order to avoid modifying the global `mime` variable.
 */
const customMime = new Mime(standardMimeTypes, otherMimeTypes, {
  // ROOT does not have a registered MIME-type yet
  // See https://github.com/root-project/root/issues/6771
  "application/x-root": ["root"],
  "text/x-python": ["py"],
  "text/x-gherkin": ["feature"],
  "text/plain": ["out", "err"],
});

/**
 * Returns mime-type of a given file name.
 * @param {String} fileName File name
 */
export function getMimeType(fileName) {
  // `Snakefile` does not have any extension,
  // so it needs to be handled manually
  if (fileName.endsWith("Snakefile")) {
    return "text/plain";
  }
  return customMime.getType(fileName);
}

/**
 * Stringify query params.
 */
export function stringifyQueryParams(params) {
  return queryString.stringify(params, {
    arrayFormat: "comma",
    skipNull: true,
    skipEmptyString: true,
  });
}

/**
 * Returns the URL of a page of the REANA documentation.
 * @param {String} docsURL Base URL of the documentation, as configured
 * @param {String} path Page path, relative to the documentation root
 * @returns {String|null} Page URL, or null when no documentation URL is set
 */
export function getDocsPageURL(docsURL, path) {
  if (!docsURL) {
    return null;
  }
  return `${docsURL.replace(/\/+$/, "")}/${path.replace(/^\/+/, "")}`;
}
