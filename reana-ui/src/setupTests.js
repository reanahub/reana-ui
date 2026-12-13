/*
  This file is part of REANA.
  Copyright (C) 2022, 2026 CERN.

  REANA is free software; you can redistribute it and/or modify it
  under the terms of the MIT License; see LICENSE file for more details.
*/

import "@testing-library/jest-dom";
import { TextDecoder, TextEncoder } from "util";

// React Router needs TextEncoder, which the jsdom test environment lacks.
if (typeof global.TextEncoder === "undefined") {
  Object.assign(global, { TextDecoder, TextEncoder });
}
