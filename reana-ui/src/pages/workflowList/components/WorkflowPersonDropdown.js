/*
  This file is part of REANA.
  Copyright (C) 2026 CERN.

  REANA is free software; you can redistribute it and/or modify it
  under the terms of the MIT License; see LICENSE file for more details.
*/

import PropTypes from "prop-types";
import {
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import { Icon } from "semantic-ui-react";

import styles from "./WorkflowPersonDropdown.module.scss";

// The list lives outside the sidebar, so opening it never changes the sidebar's
// overflow or scroll position. Only the list itself scrolls through results.
export default function WorkflowPersonDropdown({
  options,
  value,
  onChange,
  ariaLabel,
}) {
  const listId = useId();
  const triggerRef = useRef(null);
  const menuRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [position, setPosition] = useState(null);
  const selected = options.find((option) => option.value === value);
  const results = useMemo(
    () =>
      options.filter((option) =>
        option.text.toLowerCase().includes(query.toLowerCase()),
      ),
    [options, query],
  );

  useEffect(() => setOpen(false), [value]);
  useEffect(() => {
    setActiveIndex((index) => Math.min(index, Math.max(0, results.length - 1)));
  }, [results.length]);

  useLayoutEffect(() => {
    if (!open) return;
    const updatePosition = (event) => {
      if (
        event?.target instanceof Node &&
        menuRef.current?.contains(event.target)
      )
        return;
      const rect = triggerRef.current.getBoundingClientRect();
      const sidebar = triggerRef.current.closest("aside");
      const bounds = sidebar?.getBoundingClientRect();
      // A menu should not remain floating after its trigger scrolls out of view.
      if (
        rect.bottom < 0 ||
        rect.top > window.innerHeight ||
        (bounds?.height > 0 &&
          (rect.bottom <= bounds.top || rect.top >= bounds.bottom))
      ) {
        setOpen(false);
        return;
      }
      const above = Math.max(0, rect.top - 12);
      const below = Math.max(0, window.innerHeight - rect.bottom - 12);
      const height = Math.min(menuRef.current?.scrollHeight || 288, 288);
      const upwards = below < height && above > below;
      const width = Math.min(rect.width, window.innerWidth - 16);
      setPosition({
        position: "fixed",
        top: upwards ? rect.top - 4 : rect.bottom + 4,
        left: Math.max(8, Math.min(rect.left, window.innerWidth - width - 8)),
        width,
        maxHeight: Math.min(288, upwards ? above : below),
        transform: upwards ? "translateY(-100%)" : undefined,
      });
    };
    updatePosition();
    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition, true);
    return () => {
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition, true);
    };
  }, [open, results.length]);

  useLayoutEffect(() => {
    if (!open) return;
    const menu = menuRef.current;
    const item = menu?.children[activeIndex];
    if (!item) return;
    if (item.offsetTop < menu.scrollTop) {
      menu.scrollTop = item.offsetTop;
    } else if (
      item.offsetTop + item.offsetHeight >
      menu.scrollTop + menu.clientHeight
    ) {
      menu.scrollTop = item.offsetTop + item.offsetHeight - menu.clientHeight;
    }
  }, [open, activeIndex, results, position]);

  useEffect(() => {
    if (!open) return;
    const closeOutside = (event) => {
      if (
        !triggerRef.current.contains(event.target) &&
        !menuRef.current?.contains(event.target)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", closeOutside);
    return () => document.removeEventListener("mousedown", closeOutside);
  }, [open]);

  const openMenu = () => {
    if (open) return;
    setQuery("");
    setActiveIndex(
      Math.max(
        0,
        options.findIndex((option) => option.value === value),
      ),
    );
    setOpen(true);
  };
  const choose = (option) => {
    if (!option) return;
    setOpen(false);
    onChange(option.value);
  };
  const onKeyDown = (event) => {
    // Let the input method handle candidate navigation and text confirmation.
    if (event.nativeEvent.isComposing || event.keyCode === 229) return;
    if (["ArrowDown", "ArrowUp"].includes(event.key)) {
      event.preventDefault();
      if (!open) openMenu();
      else if (results.length) {
        const direction = event.key === "ArrowDown" ? 1 : -1;
        setActiveIndex(
          (index) => (index + direction + results.length) % results.length,
        );
      }
    } else if (open && ["Home", "End"].includes(event.key)) {
      event.preventDefault();
      setActiveIndex(
        event.key === "Home" ? 0 : Math.max(0, results.length - 1),
      );
    } else if (event.key === "Enter") {
      event.preventDefault();
      if (open) choose(results[activeIndex]);
      else openMenu();
    } else if (event.key === "Escape" && open) {
      event.preventDefault();
      event.stopPropagation();
      setOpen(false);
    } else if (event.key === "Tab") {
      setOpen(false);
    }
  };

  return (
    <label ref={triggerRef} className={styles.trigger}>
      <Icon name={selected?.icon || "user outline"} aria-hidden="true" />
      <input
        role="combobox"
        aria-label={ariaLabel}
        aria-autocomplete="list"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-activedescendant={
          open && results[activeIndex] ? `${listId}-${activeIndex}` : undefined
        }
        autoComplete="off"
        value={open ? query : selected?.text || value}
        placeholder={selected?.text || value}
        onFocus={openMenu}
        onClick={openMenu}
        onBlur={() => setOpen(false)}
        onKeyDown={onKeyDown}
        onChange={(event) => {
          setQuery(event.target.value);
          setActiveIndex(0);
          setOpen(true);
        }}
      />
      <Icon name="dropdown" aria-hidden="true" />
      {open &&
        createPortal(
          <div
            id={listId}
            role="listbox"
            aria-label={`${ariaLabel} options`}
            ref={menuRef}
            className={styles.menu}
            style={{ ...position, visibility: position ? "visible" : "hidden" }}
            onMouseDown={(event) => event.preventDefault()}
          >
            {results.map((option, index) => (
              <div
                key={option.value}
                id={`${listId}-${index}`}
                role="option"
                aria-selected={option.value === value}
                className={index === activeIndex ? styles.active : undefined}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => choose(option)}
              >
                <Icon name={option.icon} aria-hidden="true" />
                {option.text}
              </div>
            ))}
            {!results.length && <div role="status">No results found.</div>}
          </div>,
          document.body,
        )}
    </label>
  );
}

WorkflowPersonDropdown.propTypes = {
  options: PropTypes.arrayOf(
    PropTypes.shape({
      text: PropTypes.string.isRequired,
      value: PropTypes.string.isRequired,
      icon: PropTypes.string,
    }),
  ).isRequired,
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  ariaLabel: PropTypes.string.isRequired,
};
