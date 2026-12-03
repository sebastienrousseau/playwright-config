// SPDX-FileCopyrightText: 2026 Sebastien Rousseau <sebastienrousseau@users.noreply.github.com>
// SPDX-License-Identifier: Apache-2.0 OR MIT

export interface PlaywrightConfig {
  [key: string]: unknown;
}

declare const config: PlaywrightConfig;
export default config;
