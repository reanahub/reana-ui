/*
  This file is part of REANA.

  REANA is free software; you can redistribute it and/or modify it
  under the terms of the MIT License; see LICENSE file for more details.
*/

import { fireEvent, render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { MemoryRouter } from "react-router-dom";
import { createStore } from "redux";

import { CONFIG_RECEIVED, QUOTA_RECEIVED } from "~/actions";
import reducer from "~/reducers";
import NotificationBell from "../NotificationBell";

function renderBell(quotaEnabled) {
  const store = createStore(reducer);
  store.dispatch({ type: CONFIG_RECEIVED, quota_enabled: quotaEnabled });
  store.dispatch({
    type: QUOTA_RECEIVED,
    quota: {
      cpu: { usage: { raw: 120 }, limit: { raw: 100 }, health: "critical" },
      disk: { usage: { raw: 90 }, limit: { raw: 100 }, health: "warning" },
    },
  });
  const { container } = render(
    <Provider store={store}>
      <MemoryRouter>
        <NotificationBell />
      </MemoryRouter>
    </Provider>,
  );
  fireEvent.click(container.querySelector(".bell"));
  return container;
}

test("ignores reported quota usage when quotas are disabled", async () => {
  const bell = renderBell(false);
  expect(bell.querySelector(".red.circle")).not.toBeInTheDocument();
  expect(
    await screen.findByText("You have no notifications"),
  ).toBeInTheDocument();
});

test("shows critical and warning notifications when quotas are enabled", async () => {
  const bell = renderBell(true);
  expect(bell.querySelector(".red.circle")).toBeInTheDocument();
  expect(await screen.findByText("CPU quota exceeded")).toBeInTheDocument();
  expect(screen.getByText("High Disk usage")).toBeInTheDocument();
});
