/*
  This file is part of REANA.
  Copyright (C) 2026 CERN.

  REANA is free software; you can redistribute it and/or modify it
  under the terms of the MIT License; see LICENSE file for more details.
*/

import { fireEvent, render, screen } from "@testing-library/react";
import WorkflowPersonDropdown from "./WorkflowPersonDropdown";

const options = [
  { text: "Anybody", value: "anybody", icon: "users" },
  {
    text: "alice@example.org",
    value: "alice@example.org",
    icon: "user outline",
  },
  { text: "bob@example.org", value: "bob@example.org", icon: "user outline" },
];
const props = {
  options,
  value: "anybody",
  ariaLabel: "Shared with",
  onChange: jest.fn(),
};

beforeEach(() => jest.clearAllMocks());
afterEach(() => jest.restoreAllMocks());

test("searches people without changing the applied filter until a result is chosen", () => {
  render(<WorkflowPersonDropdown {...props} />);
  const input = screen.getByRole("combobox", { name: "Shared with" });
  fireEvent.focus(input);
  fireEvent.change(input, { target: { value: "ALICE" } });
  expect(screen.getAllByRole("option")).toHaveLength(1);
  expect(screen.getByRole("option")).toHaveTextContent("alice@example.org");
  expect(props.onChange).not.toHaveBeenCalled();
  fireEvent.mouseDown(screen.getByRole("option"));
  fireEvent.click(screen.getByRole("option"));
  expect(props.onChange).toHaveBeenCalledWith("alice@example.org");
  expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
});

test("supports keyboard selection, Escape and Tab", () => {
  render(<WorkflowPersonDropdown {...props} />);
  const input = screen.getByRole("combobox");
  fireEvent.keyDown(input, { key: "ArrowDown" });
  fireEvent.keyDown(input, { key: "ArrowDown" });
  expect(
    document.getElementById(input.getAttribute("aria-activedescendant")),
  ).toHaveTextContent("alice@example.org");
  fireEvent.keyDown(input, { key: "Enter" });
  expect(props.onChange).toHaveBeenCalledWith("alice@example.org");
  fireEvent.click(input);
  fireEvent.keyDown(input, { key: "Escape" });
  expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  fireEvent.click(input);
  fireEvent.keyDown(input, { key: "Tab" });
  expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
});

test.each([
  ["isComposing", { isComposing: true }],
  ["legacy composition key code", { keyCode: 229 }],
])("leaves keyboard events to the input method during %s", (_, composition) => {
  render(<WorkflowPersonDropdown {...props} />);
  const input = screen.getByRole("combobox");
  fireEvent.focus(input);
  fireEvent.compositionStart(input);
  fireEvent.change(input, { target: { value: "example.org" } });
  const active = input.getAttribute("aria-activedescendant");

  for (const key of [
    "ArrowDown",
    "ArrowUp",
    "Home",
    "End",
    "Enter",
    "Escape",
  ]) {
    expect(fireEvent.keyDown(input, { key, ...composition })).toBe(true);
    expect(props.onChange).not.toHaveBeenCalled();
    expect(screen.getByRole("listbox")).toBeInTheDocument();
    expect(input).toHaveAttribute("aria-activedescendant", active);
  }

  fireEvent.compositionEnd(input);
  fireEvent.keyDown(input, { key: "Enter" });
  expect(props.onChange).toHaveBeenCalledTimes(1);
  expect(props.onChange).toHaveBeenCalledWith("alice@example.org");
  expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
});

test("handles no search results and closes when clicking outside", () => {
  render(<WorkflowPersonDropdown {...props} />);
  const input = screen.getByRole("combobox");
  fireEvent.change(input, { target: { value: "missing" } });
  expect(screen.getByRole("status")).toHaveTextContent("No results found.");
  expect(input).not.toHaveAttribute("aria-activedescendant");
  fireEvent.keyDown(input, { key: "Enter" });
  expect(props.onChange).not.toHaveBeenCalled();
  fireEvent.mouseDown(document.body);
  expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
});

test.each([80, 600])(
  "fits the menu in the viewport when the trigger is at %spx",
  (top) => {
    jest.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue({
      top,
      bottom: top + 34,
      left: 20,
      right: 270,
      width: 250,
      height: 34,
    });
    render(<WorkflowPersonDropdown {...props} />);
    fireEvent.click(screen.getByRole("combobox"));
    const menu = screen.getByRole("listbox");
    const edge = parseFloat(menu.style.top);
    const height = parseFloat(menu.style.maxHeight);
    const upwards = menu.style.transform === "translateY(-100%)";
    expect(menu).toHaveStyle({ position: "fixed", width: "250px" });
    expect(upwards ? edge - height : edge).toBeGreaterThanOrEqual(8);
    expect(upwards ? edge : edge + height).toBeLessThanOrEqual(
      window.innerHeight - 8,
    );
    expect(upwards).toBe(top === 600);
  },
);

test("repositions on resize and ancestor scroll, then removes listeners on unmount", () => {
  const rect = {
    top: 80,
    bottom: 114,
    left: 20,
    right: 270,
    width: 250,
    height: 34,
  };
  jest
    .spyOn(HTMLElement.prototype, "getBoundingClientRect")
    .mockImplementation(() => rect);
  const remove = jest.spyOn(window, "removeEventListener");
  const { unmount } = render(<WorkflowPersonDropdown {...props} />);
  fireEvent.click(screen.getByRole("combobox"));
  rect.top = 120;
  rect.bottom = 154;
  fireEvent.scroll(window);
  expect(screen.getByRole("listbox")).toHaveStyle({ top: "158px" });
  rect.left = 40;
  fireEvent.resize(window);
  expect(screen.getByRole("listbox")).toHaveStyle({ left: "40px" });
  unmount();
  expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  expect(remove).toHaveBeenCalledWith("scroll", expect.any(Function), true);
  expect(remove).toHaveBeenCalledWith("resize", expect.any(Function));
});

test("keeps the selected result visible after the menu receives its viewport height", () => {
  jest.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue({
    top: 80,
    bottom: 114,
    left: 20,
    right: 270,
    width: 250,
    height: 34,
  });
  jest.spyOn(HTMLElement.prototype, "scrollHeight", "get").mockReturnValue(600);
  jest
    .spyOn(HTMLElement.prototype, "clientHeight", "get")
    .mockImplementation(function () {
      return parseFloat(this.style.maxHeight) || 100;
    });
  jest.spyOn(HTMLElement.prototype, "offsetTop", "get").mockReturnValue(400);
  jest.spyOn(HTMLElement.prototype, "offsetHeight", "get").mockReturnValue(200);
  render(<WorkflowPersonDropdown {...props} value="bob@example.org" />);
  const input = screen.getByRole("combobox");
  fireEvent.click(input);
  const menu = screen.getByRole("listbox");
  const active = document.getElementById(
    input.getAttribute("aria-activedescendant"),
  );
  expect(active.offsetTop).toBeGreaterThanOrEqual(menu.scrollTop);
  expect(active.offsetTop + active.offsetHeight).toBeLessThanOrEqual(
    menu.scrollTop + menu.clientHeight,
  );
});
