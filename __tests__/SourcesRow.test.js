/**
 * Tests for components/inspector_panel/SourcesRow.jsx
 *
 * Covers: rendering of all SourceItem fields, hiding empty fields, record_id
 * links, between formatting and rendering a confidence of 0.
 */

import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import SourcesRow from "@/components/inspector_panel/SourcesRow";

const tips = { source: "Sources tooltip" };

function renderSources(sources) {
  return render(
    <SourcesRow
      entity={{ sources: JSON.stringify(sources) }}
      mode="light"
      tips={tips}
    />,
  );
}

function expectField(label, value) {
  const labelEl = screen.getByText(`${label}:`, { exact: false });
  expect(labelEl.parentElement).toHaveTextContent(`${label}: ${value}`);
}

describe("SourcesRow", () => {
  it("renders all source fields when present", () => {
    renderSources([
      {
        property: "/properties/operating_status",
        dataset: "Overture-signals",
        license: "CDLA-Permissive-2.0",
        record_id: "bb4c6a8d-90f0-4142-9bfe-ae290d8c35c0",
        update_time: "2026-06-15T14:07:52Z",
        confidence: 0.87,
        between: null,
        provider: "overture",
        resource: "operating_status_signal",
        version: "2026-06-15",
      },
    ]);

    expectField("dataset", "Overture-signals");
    expectField("record_id", "bb4c6a8d-90f0-4142-9bfe-ae290d8c35c0");
    expectField("update_time", "2026-06-15T14:07:52Z");
    expectField("property", "/properties/operating_status");
    expectField("confidence", "0.87");
    expectField("license", "CDLA-Permissive-2.0");
    expectField("provider", "overture");
    expectField("resource", "operating_status_signal");
    expectField("version", "2026-06-15");
    expect(screen.queryByText("between:", { exact: false })).toBeNull();
  });

  it("hides fields that are null, missing or empty", () => {
    renderSources([
      {
        property: "",
        dataset: "Overture",
        record_id: null,
        confidence: null,
        between: [],
        provider: "overture",
      },
    ]);

    expectField("dataset", "Overture");
    expectField("provider", "overture");
    for (const label of [
      "property",
      "record_id",
      "update_time",
      "between",
      "confidence",
      "license",
      "resource",
      "version",
    ]) {
      expect(screen.queryByText(`${label}:`, { exact: false })).toBeNull();
    }
  });

  it("links record_id for known datasets", () => {
    renderSources([{ property: "", dataset: "meta", record_id: "12345" }]);

    expect(screen.getByRole("link", { name: "12345" })).toHaveAttribute(
      "href",
      "https://facebook.com/12345",
    );
  });

  it("formats between as a comma-separated list", () => {
    renderSources([
      { property: "", dataset: "OpenStreetMap", between: [0, 0.5] },
    ]);

    expectField("between", "0, 0.5");
  });

  it("renders a confidence of 0", () => {
    renderSources([{ property: "", dataset: "meta", confidence: 0 }]);

    expectField("confidence", "0");
  });
});
