<!-- markdownlint-disable MD013 -->
<!-- markdownlint-disable MD024 -->

<!-- markdownlint-disable MD013 -->

# Changelog

## [0.95.0](https://github.com/reanahub/reana-ui/compare/0.9.4...0.95.0) (2026-12-28)


### ⚠ BREAKING CHANGES

* **auth:** Deploy this UI with the OIDC-compatible REANA server and enable its browser login flow. Local email/password sign-in, registration, email confirmation and legacy token requests are removed. Sign in again through the configured identity provider after upgrading, and use the matching OIDC client with reana-client login instead of copying a token from the profile. Renew delegated GitLab webhook authorisation when it expires so GitLab can keep starting workflows.
* **gitlab:** The REST API endpoint `gitlab_projects` now includes pagination details.

### Build

* **deps:** bump axios and fix prettier CI setup ([#447](https://github.com/reanahub/reana-ui/issues/447)) ([5e742a2](https://github.com/reanahub/reana-ui/commit/5e742a22cb45f163ebfa741bcd190d97312fe000))
* **deps:** bump axios, dompurify, sass and more ([#509](https://github.com/reanahub/reana-ui/issues/509)) ([31ac9e8](https://github.com/reanahub/reana-ui/commit/31ac9e8d7d14b9fd09e3de8a9513b6b1251d396b))
* **deps:** bump axios, dompurify, sass and more ([#536](https://github.com/reanahub/reana-ui/issues/536)) ([3d7e201](https://github.com/reanahub/reana-ui/commit/3d7e20156fdb54be3cc9a2693b4047de7b929fad))
* **deps:** bump axios, dompurify, sass and more ([#548](https://github.com/reanahub/reana-ui/issues/548)) ([5c76947](https://github.com/reanahub/reana-ui/commit/5c76947f4b9b8dfe3572e85a4c1b69361003787e))
* **deps:** bump axios, dompurify, sass and more ([#552](https://github.com/reanahub/reana-ui/issues/552)) ([3428061](https://github.com/reanahub/reana-ui/commit/34280615142f24d5493c2f005e8fc6fd503aefa0))
* **deps:** bump axios, webpack, postcss and more ([#482](https://github.com/reanahub/reana-ui/issues/482)) ([19a3628](https://github.com/reanahub/reana-ui/commit/19a36288708089f567286e1a7cb09bfcb5ef8dc4))
* **deps:** bump babel, js-yaml, node-forge & brace-expansion ([#455](https://github.com/reanahub/reana-ui/issues/455)) ([e3a33a2](https://github.com/reanahub/reana-ui/commit/e3a33a28b7e1d473fdd014734df6948b48787187))
* **deps:** bump babel, less, dompurify and more ([#490](https://github.com/reanahub/reana-ui/issues/490)) ([c60dbda](https://github.com/reanahub/reana-ui/commit/c60dbda10abc3bf1ac62d14e621cd1755fa89e01))
* **deps:** bump lodash to 4.17.23 ([#463](https://github.com/reanahub/reana-ui/issues/463)) ([46d4890](https://github.com/reanahub/reana-ui/commit/46d48906c9c0bdca975fb0ce250a580ee29baac2))
* **deps:** upgrade node, yarn and nginx ([#458](https://github.com/reanahub/reana-ui/issues/458)) ([e98bfe0](https://github.com/reanahub/reana-ui/commit/e98bfe0d65ddf8b16d3c242d288d0762a22e80ac)), refs [#456](https://github.com/reanahub/reana-ui/issues/456)
* **deps:** upgrade query-string to 10 ([#552](https://github.com/reanahub/reana-ui/issues/552)) ([0ba79fe](https://github.com/reanahub/reana-ui/commit/0ba79febfdc63ebbad83aa5503e2e3a00877b0c4))
* **deps:** upgrade React Router to 7 ([#554](https://github.com/reanahub/reana-ui/issues/554)) ([90d6bb7](https://github.com/reanahub/reana-ui/commit/90d6bb7587d865a4437d8fc1b6c4013cb4ee0f54))
* **docker:** fix FromAsCasing warning ([#411](https://github.com/reanahub/reana-ui/issues/411)) ([b203d93](https://github.com/reanahub/reana-ui/commit/b203d93f854d89b302c712b5734cda0b5aabdbb9)), refs [#410](https://github.com/reanahub/reana-ui/issues/410)
* **docker:** fix FromAsCasing warning ([#425](https://github.com/reanahub/reana-ui/issues/425)) ([0e685f1](https://github.com/reanahub/reana-ui/commit/0e685f14f6ef7695b6ca7de6b1bf922e889005a3))
* **docker:** fix FromAsCasing warning ([#425](https://github.com/reanahub/reana-ui/issues/425)) ([63f2e31](https://github.com/reanahub/reana-ui/commit/63f2e31c230aeb3d74ff12c9aab07981e663a1f5)), refs [#410](https://github.com/reanahub/reana-ui/issues/410)
* **docker:** hide the Nginx version in HTTP responses ([#555](https://github.com/reanahub/reana-ui/issues/555)) ([ccff0b3](https://github.com/reanahub/reana-ui/commit/ccff0b3277f960d8ed76035b96bbbf2c05d5877e))
* **docker:** upgrade Nginx to 1.30.7 on Alpine ([#547](https://github.com/reanahub/reana-ui/issues/547)) ([6c79f8d](https://github.com/reanahub/reana-ui/commit/6c79f8d576d92574b9a3b6481eaf30bc76cfa2d6))
* **docker:** upgrade Nginx to 1.30.9 ([#551](https://github.com/reanahub/reana-ui/issues/551)) ([5efa9df](https://github.com/reanahub/reana-ui/commit/5efa9dfe29a2c39bea29c1399a561adce26a0b45))
* **docker:** upgrade Node to 22.23.5 ([#548](https://github.com/reanahub/reana-ui/issues/548)) ([bf60ce8](https://github.com/reanahub/reana-ui/commit/bf60ce8c929ba140de79f4a350979c72b1aa30df))
* **package:** upgrade to yarn v4 and eslint v9 ([#447](https://github.com/reanahub/reana-ui/issues/447)) ([ffbabe0](https://github.com/reanahub/reana-ui/commit/ffbabe04e9d6c5b8db79f88064f36f4128b3af68)), refs [#346](https://github.com/reanahub/reana-ui/issues/346)


### Features

* **auth:** adopt OIDC sessions and webhook renewal ([#517](https://github.com/reanahub/reana-ui/issues/517)) ([5b2647a](https://github.com/reanahub/reana-ui/commit/5b2647ab23b105f08cc1f2281440b94b624f16df))
* **dask:** hide service logs tab if dask not supported ([#466](https://github.com/reanahub/reana-ui/issues/466)) ([50f2fa9](https://github.com/reanahub/reana-ui/commit/50f2fa95febacb1ae4cdc143638078c1d73cb040)), refs [#462](https://github.com/reanahub/reana-ui/issues/462)
* **file-preview:** add text previews for out, sh, and err files ([#439](https://github.com/reanahub/reana-ui/issues/439)) ([0874498](https://github.com/reanahub/reana-ui/commit/0874498c8d9609c226407c0d0a9ca09a060a95dd)), refs [#438](https://github.com/reanahub/reana-ui/issues/438)
* **file-preview:** allow preview of gherkin feature files ([#412](https://github.com/reanahub/reana-ui/issues/412)) ([77d55b7](https://github.com/reanahub/reana-ui/commit/77d55b702ba12fb4eafe1b7191275e767a825d49))
* **gitlab:** add filtering for GitLab project lists ([#403](https://github.com/reanahub/reana-ui/issues/403)) ([c2e8b6c](https://github.com/reanahub/reana-ui/commit/c2e8b6c843eaa01c4191676789bb21a58291cf30))
* **gitlab:** add pagination for GitLab project lists ([#403](https://github.com/reanahub/reana-ui/issues/403)) ([d403634](https://github.com/reanahub/reana-ui/commit/d4036342dd5c2e89c840da15f993b112a8ef2fa6))
* **profile:** show CPU quota period window ([#494](https://github.com/reanahub/reana-ui/issues/494)) ([90df5f0](https://github.com/reanahub/reana-ui/commit/90df5f04854bd04ef76e45058c4f55f4beb2cd22))
* **progress:** add circular progress bar in workflow list page ([#394](https://github.com/reanahub/reana-ui/issues/394)) ([7f4f1ac](https://github.com/reanahub/reana-ui/commit/7f4f1ac456dcf5602ed3d0e37bcdb8e3447a17eb))
* **sessions:** add modal for choosing session environment ([#405](https://github.com/reanahub/reana-ui/issues/405)) ([7a83b20](https://github.com/reanahub/reana-ui/commit/7a83b206cd8d3c7f20f511780519ee8192c83ef5))
* **signin:** add EOSC EU Node AAI authentication ([#444](https://github.com/reanahub/reana-ui/issues/444)) ([bd31f40](https://github.com/reanahub/reana-ui/commit/bd31f40ade36c55ff9afb5ede9bda2aef3190cc5))
* **signin:** skip confirm email notice under auto token policy ([#474](https://github.com/reanahub/reana-ui/issues/474)) ([67afd16](https://github.com/reanahub/reana-ui/commit/67afd16aa6bdbd08724c59c70a1e8f8c05a0f39f))
* **status:** add footnote explaining available number of jobs ([#467](https://github.com/reanahub/reana-ui/issues/467)) ([00a7eae](https://github.com/reanahub/reana-ui/commit/00a7eaea443e0e8eda64c5f43291fb3788c90669)), refs [#464](https://github.com/reanahub/reana-ui/issues/464)
* **status:** display per-backend concurrency limits ([#516](https://github.com/reanahub/reana-ui/issues/516)) ([5e066e4](https://github.com/reanahub/reana-ui/commit/5e066e4206f047ed56d8cde2e146c903ee26ccf5))
* **ui:** add dropdowns for filtering shared workflows ([#375](https://github.com/reanahub/reana-ui/issues/375)) ([ea20030](https://github.com/reanahub/reana-ui/commit/ea20030adabe79d8ee55b889f7381ae75c164981)), refs [#367](https://github.com/reanahub/reana-ui/issues/367)
* **ui:** add workflow sharing modal ([#375](https://github.com/reanahub/reana-ui/issues/375)) ([7722ff3](https://github.com/reanahub/reana-ui/commit/7722ff385d24680d1c8fc3007c7fe65a94b48974)), refs [#651](https://github.com/reanahub/reana-ui/issues/651)
* **ui:** introduce prune workspace functionality ([#478](https://github.com/reanahub/reana-ui/issues/478)) ([ccf7137](https://github.com/reanahub/reana-ui/commit/ccf71371519f70e28c1a1892e1903ea4f9d010cf)), refs [#476](https://github.com/reanahub/reana-ui/issues/476)
* **ui:** make details available for shared workflows ([#375](https://github.com/reanahub/reana-ui/issues/375)) ([089853f](https://github.com/reanahub/reana-ui/commit/089853fc2a3347baf0fc4d260d3915293f9913c1))
* **ui:** persist workflow page tabs and filters in URLs ([#440](https://github.com/reanahub/reana-ui/issues/440)) ([10f2bcd](https://github.com/reanahub/reana-ui/commit/10f2bcd2803cb65c0e8551daa344ee715aad335f)), refs [#437](https://github.com/reanahub/reana-ui/issues/437)
* **workflow-badges:** add Dask dashboard icon ([#417](https://github.com/reanahub/reana-ui/issues/417)) ([e4c024b](https://github.com/reanahub/reana-ui/commit/e4c024b755ecb0e5bc01516a8104425aa661832d)), refs [#415](https://github.com/reanahub/reana-ui/issues/415)
* **workflow-delete:** guard deletion of restarted runs ([#469](https://github.com/reanahub/reana-ui/issues/469)) ([90a7e68](https://github.com/reanahub/reana-ui/commit/90a7e68e116acee03ae56f5b3fa742a10f8b1759)), refs [#448](https://github.com/reanahub/reana-ui/issues/448)
* **workflow-details:** add service logs tab ([#426](https://github.com/reanahub/reana-ui/issues/426)) ([adee81c](https://github.com/reanahub/reana-ui/commit/adee81c0cc7df5ef5cb10c916df3c92b7e2e6d28))
* **workflow-details:** add shareable links for workspace files ([#506](https://github.com/reanahub/reana-ui/issues/506)) ([036d00f](https://github.com/reanahub/reana-ui/commit/036d00f6296836ab80c5f96ec5d165f262acf6b9))
* **workflow-details:** permanent line anchors for logs ([#511](https://github.com/reanahub/reana-ui/issues/511)) ([1423883](https://github.com/reanahub/reana-ui/commit/1423883032847649ec854884950284d4aeeaa403)), refs [#503](https://github.com/reanahub/reana-ui/issues/503)
* **workflow-details:** redesign subtler step duration badge ([#461](https://github.com/reanahub/reana-ui/issues/461)) ([d3e7662](https://github.com/reanahub/reana-ui/commit/d3e766250703dc99c764363f21168a30ff2ee66d)), refs [#352](https://github.com/reanahub/reana-ui/issues/352)
* **workflow-details:** reorder log tabs ([#499](https://github.com/reanahub/reana-ui/issues/499)) ([55b8d39](https://github.com/reanahub/reana-ui/commit/55b8d39294a6bd347df9534d87e55eaaa74654d5))
* **workflow-list:** add interactive session filter ([#436](https://github.com/reanahub/reana-ui/issues/436)) ([093f532](https://github.com/reanahub/reana-ui/commit/093f5328c9e72da2a5cc0ea10d93c5daeb4da02b)), refs [#435](https://github.com/reanahub/reana-ui/issues/435)
* **workflow-list:** add more pagination size options ([#442](https://github.com/reanahub/reana-ui/issues/442)) ([a510331](https://github.com/reanahub/reana-ui/commit/a510331b812e8c54e1166c68b64889e51db3f90e))
* **workflow-list:** introduce faceted sidebar filtering ([#514](https://github.com/reanahub/reana-ui/issues/514)) ([eaaec40](https://github.com/reanahub/reana-ui/commit/eaaec40c2952bf23eb3b502829f51d4d84149c93))
* **workflow-list:** redesign subtler progress bar and badges ([#394](https://github.com/reanahub/reana-ui/issues/394)) ([660584e](https://github.com/reanahub/reana-ui/commit/660584e53d4c63d100bad73c39e674af12022824))
* **workflow-list:** unify badge style and remove nested links ([#394](https://github.com/reanahub/reana-ui/issues/394)) ([d623ff4](https://github.com/reanahub/reana-ui/commit/d623ff44e1fb3aa6505597c2e70bd6bd674a7e6c))


### Bug fixes

* **auth:** improve missing entitlements screen ([#542](https://github.com/reanahub/reana-ui/issues/542)) ([306a2ce](https://github.com/reanahub/reana-ui/commit/306a2cef44416a3653db2dc14215c2992e9b68e1)), refs [#541](https://github.com/reanahub/reana-ui/issues/541)
* **auth:** limit self-logout to session expiry 401 responses ([#492](https://github.com/reanahub/reana-ui/issues/492)) ([0c9ba31](https://github.com/reanahub/reana-ui/commit/0c9ba31fe89f50a5bc9a7e603bcaa1b322033926))
* **auth:** redirect to sign-in page on session expiry ([#491](https://github.com/reanahub/reana-ui/issues/491)) ([da97ef1](https://github.com/reanahub/reana-ui/commit/da97ef10b42eafd2b16a85b0cdd4d585ff695d0c))
* **client:** send sign-in credentials as form data ([#498](https://github.com/reanahub/reana-ui/issues/498)) ([448a015](https://github.com/reanahub/reana-ui/commit/448a01501bc9664518b527e64be4ad0c50e08fa6))
* **client:** send unshare email as query parameter ([#533](https://github.com/reanahub/reana-ui/issues/533)) ([5c02725](https://github.com/reanahub/reana-ui/commit/5c0272543053e9d22f3693451dcd71bb96d9d392))
* **dask:** hide empty service log component selector ([#496](https://github.com/reanahub/reana-ui/issues/496)) ([06b1629](https://github.com/reanahub/reana-ui/commit/06b162984fa967265cd3a39f219117af55b79662)), refs [#493](https://github.com/reanahub/reana-ui/issues/493)
* **file-preview:** run ROOT previews in a sandboxed viewer ([#539](https://github.com/reanahub/reana-ui/issues/539)) ([0ba46fd](https://github.com/reanahub/reana-ui/commit/0ba46fd27f5af257770ec0ba75438cb4958f26f2)), refs [#538](https://github.com/reanahub/reana-ui/issues/538)
* **file-preview:** stop transpiling jsroot ([#531](https://github.com/reanahub/reana-ui/issues/531)) ([c89001c](https://github.com/reanahub/reana-ui/commit/c89001c4e20cc3d7434461c8a6c9fba5ee7b7d9e))
* **gitlab:** redirect user to repository after clicking on name ([#406](https://github.com/reanahub/reana-ui/issues/406)) ([9b0c589](https://github.com/reanahub/reana-ui/commit/9b0c589eb3421a47d2443cc10facd877e88f4d7b)), refs [#356](https://github.com/reanahub/reana-ui/issues/356)
* **launch:** render structured validation warnings ([#520](https://github.com/reanahub/reana-ui/issues/520)) ([0546027](https://github.com/reanahub/reana-ui/commit/05460273b04d64ba17933c1e602e3bc0637bc185)), refs [#519](https://github.com/reanahub/reana-ui/issues/519)
* **profile:** hide GitLab box when not configured by the admins ([#430](https://github.com/reanahub/reana-ui/issues/430)) ([7a657dc](https://github.com/reanahub/reana-ui/commit/7a657dce046ede543b67f4a86da709bb4f89256d)), refs [#428](https://github.com/reanahub/reana-ui/issues/428)
* **profile:** update reana-client connection instructions ([#534](https://github.com/reanahub/reana-ui/issues/534)) ([667d499](https://github.com/reanahub/reana-ui/commit/667d4992896700ad70a33287180c8661c6125107))
* **signin:** display OAuth error messages in UI ([#444](https://github.com/reanahub/reana-ui/issues/444)) ([d2ba0eb](https://github.com/reanahub/reana-ui/commit/d2ba0ebfbc3daa1758b08252ac3ed10973dca326))
* **signin:** reload page after OAuth signin to fetch user data ([#444](https://github.com/reanahub/reana-ui/issues/444)) ([cb267e9](https://github.com/reanahub/reana-ui/commit/cb267e9079788534569657416105b44e8a4908ce))
* **ui:** fix workflow sharing interface after UI changes ([#375](https://github.com/reanahub/reana-ui/issues/375)) ([83eee02](https://github.com/reanahub/reana-ui/commit/83eee025b560c97467325747c2a95319ec6bd04e))
* **ui:** show Jupyter badge only after notebook is running ([#416](https://github.com/reanahub/reana-ui/issues/416)) ([35c98b5](https://github.com/reanahub/reana-ui/commit/35c98b51ed52db70f03462c44a26533e64cab644)), refs [#408](https://github.com/reanahub/reana-ui/issues/408)
* **welcome:** link client installation docs ([#540](https://github.com/reanahub/reana-ui/issues/540)) ([a93f9b3](https://github.com/reanahub/reana-ui/commit/a93f9b3fc538d51e2a0068f59aa15fd8927745ef)), refs [#537](https://github.com/reanahub/reana-ui/issues/537)
* **workflow-details:** handle special characters in file names ([#550](https://github.com/reanahub/reana-ui/issues/550)) ([10a084e](https://github.com/reanahub/reana-ui/commit/10a084ef63348aea5c2464936962eecb31819d3f))
* **workflow-details:** read Dask availability as a JSON boolean ([#560](https://github.com/reanahub/reana-ui/issues/560)) ([16a08d9](https://github.com/reanahub/reana-ui/commit/16a08d947c01f8d60bf351b81e3fe47f2d06a9c9))
* **workflow-details:** show the logs of every job ([#562](https://github.com/reanahub/reana-ui/issues/562)) ([3279ae6](https://github.com/reanahub/reana-ui/commit/3279ae67f33986da4eb55824b82902c4b9fb64df))
* **workflow-details:** stop workspace spinner on fetch errors ([#497](https://github.com/reanahub/reana-ui/issues/497)) ([b257848](https://github.com/reanahub/reana-ui/commit/b2578482647d697d2762fbb22b19fbf1d367d64c))
* **workflow-list:** improve sharing filter URL state handling ([#507](https://github.com/reanahub/reana-ui/issues/507)) ([4dba8f4](https://github.com/reanahub/reana-ui/commit/4dba8f47c99a64c96a6f36b423be974636c2cda8)), refs [#508](https://github.com/reanahub/reana-ui/issues/508)
* **workflow-list:** show shared workflows for brand new users ([#429](https://github.com/reanahub/reana-ui/issues/429)) ([c53b4ed](https://github.com/reanahub/reana-ui/commit/c53b4edbeeabefd1d88b5080acbfa1ea64775edc)), refs [#413](https://github.com/reanahub/reana-ui/issues/413)
* **workflow-list:** show Welcome page for users without tokens ([#444](https://github.com/reanahub/reana-ui/issues/444)) ([ee44432](https://github.com/reanahub/reana-ui/commit/ee44432051b03c0859249c0889b8b013abeedb2e))


### Code refactoring

* **workflow-badges:** centralise list and details components ([#394](https://github.com/reanahub/reana-ui/issues/394)) ([fa65bb5](https://github.com/reanahub/reana-ui/commit/fa65bb5df8d8ec498a6c2db4c836c5e23552efbd)), refs [#151](https://github.com/reanahub/reana-ui/issues/151) [#395](https://github.com/reanahub/reana-ui/issues/395)


### Continuous integration

* **actions:** update GitHub actions due to Node 16 deprecation ([#401](https://github.com/reanahub/reana-ui/issues/401)) ([43ced0c](https://github.com/reanahub/reana-ui/commit/43ced0c02c16f90c3f637e6b4c31feec817277d6))
* **actions:** upgrade GitHub actions to latest versions ([#557](https://github.com/reanahub/reana-ui/issues/557)) ([2d8de74](https://github.com/reanahub/reana-ui/commit/2d8de7454869b12ebceb81fe5f13e4fa5befa8c0))
* **actions:** upgrade to Ubuntu 24.04 and Python 3.12 ([#409](https://github.com/reanahub/reana-ui/issues/409)) ([1561a4b](https://github.com/reanahub/reana-ui/commit/1561a4b4e4944ecc19f5bca34041c41155655d4f))
* **commitlint:** fix local running of commit linter on macOS ([#427](https://github.com/reanahub/reana-ui/issues/427)) ([af8c32b](https://github.com/reanahub/reana-ui/commit/af8c32b510a227feb01fc43b3fa8b734087f1405))
* **commitlint:** improve checking of merge commits ([#409](https://github.com/reanahub/reana-ui/issues/409)) ([c066472](https://github.com/reanahub/reana-ui/commit/c06647276d52807e29c0b382c819f6cd0513f562))
* **docker:** remove unused image release job ([#556](https://github.com/reanahub/reana-ui/issues/556)) ([f63d708](https://github.com/reanahub/reana-ui/commit/f63d70823582611b894b4d2d6ebf67996fcdbe73))
* **jsonlint:** add JSON linting checks ([#485](https://github.com/reanahub/reana-ui/issues/485)) ([2177c12](https://github.com/reanahub/reana-ui/commit/2177c12e45901fd204ef96e71422df004566c72b))
* **markdownlint:** add Markdown linting checks ([#485](https://github.com/reanahub/reana-ui/issues/485)) ([546c789](https://github.com/reanahub/reana-ui/commit/546c78943457b7da3aedce9314ee466271194599))
* **release-please:** upgrade action to v5 ([#521](https://github.com/reanahub/reana-ui/issues/521)) ([c93e12d](https://github.com/reanahub/reana-ui/commit/c93e12d6d90e245a379b112d0bde104541b07b8d))
* **run-tests:** add usage help and refactor options ([#485](https://github.com/reanahub/reana-ui/issues/485)) ([f17a50f](https://github.com/reanahub/reana-ui/commit/f17a50fa9b05f8a2cd98e12830ae28b44774138a))
* **run-tests:** use clear headings and highlight errors ([#558](https://github.com/reanahub/reana-ui/issues/558)) ([7820f09](https://github.com/reanahub/reana-ui/commit/7820f09f6aedbf3c7a1abe1d621e74880ddbe7e2))
* **runners:** upgrade CI runners to Ubuntu 22.04 ([#422](https://github.com/reanahub/reana-ui/issues/422)) ([0e685f1](https://github.com/reanahub/reana-ui/commit/0e685f14f6ef7695b6ca7de6b1bf922e889005a3))
* **runners:** upgrade CI runners to Ubuntu 22.04 ([#422](https://github.com/reanahub/reana-ui/issues/422)) ([e2061a9](https://github.com/reanahub/reana-ui/commit/e2061a91fc696b14569719d836e10b4f564b1a2b))
* **shfmt:** add shfmt code formatting checks ([#485](https://github.com/reanahub/reana-ui/issues/485)) ([62d0e6b](https://github.com/reanahub/reana-ui/commit/62d0e6bd160f9ac2f2dad4cc6a5e08f548c26ef2))
* **yamllint:** add YAML linting checks ([#485](https://github.com/reanahub/reana-ui/issues/485)) ([2fa17fb](https://github.com/reanahub/reana-ui/commit/2fa17fba4a2436858cd4feadb1a42b9778bc4879))


### Documentation

* **readme:** update local development instructions ([#432](https://github.com/reanahub/reana-ui/issues/432)) ([9b80eaf](https://github.com/reanahub/reana-ui/commit/9b80eafba9c0766b558be8a06dfb569ca08cc024))


### Chores

* **master:** release 0.95.0-alpha.1 ([#419](https://github.com/reanahub/reana-ui/issues/419)) ([48ea4c3](https://github.com/reanahub/reana-ui/commit/48ea4c3afebc70f279661840f26835ea16f4b9c2))

## [0.9.4](https://github.com/reanahub/reana-ui/compare/0.9.3...0.9.4) (2024-03-04)

### Build

* **package:** require jsroot&lt;7.6.0 ([#399](https://github.com/reanahub/reana-ui/issues/399)) ([d53b290](https://github.com/reanahub/reana-ui/commit/d53b290f7264e5da8e7b31c6ef2015748146e2f0))
* **package:** update yarn.lock ([#399](https://github.com/reanahub/reana-ui/issues/399)) ([10e41b1](https://github.com/reanahub/reana-ui/commit/10e41b17cc45cb43fafa5f755c2730aa6c047933))

### Features

* **footer:** link privacy notice to configured URL ([#393](https://github.com/reanahub/reana-ui/issues/393)) ([f0edde6](https://github.com/reanahub/reana-ui/commit/f0edde6bf4ceb8a92915446d0353df009919b8f3)), closes [#392](https://github.com/reanahub/reana-ui/issues/392)

### Bug fixes

* **launcher:** remove dollar sign in generated Markdown ([#389](https://github.com/reanahub/reana-ui/issues/389)) ([8ad4afd](https://github.com/reanahub/reana-ui/commit/8ad4afdf9053a3736e4df036646aa114260f79d9))
* **progress:** update failed workflows duration using finish time ([#387](https://github.com/reanahub/reana-ui/issues/387)) ([809fdc5](https://github.com/reanahub/reana-ui/commit/809fdc5e8b35ef03490921d15febcdb819fa6df7)), closes [#386](https://github.com/reanahub/reana-ui/issues/386)
* **router:** show 404 page for invalid URLs ([#382](https://github.com/reanahub/reana-ui/issues/382)) ([c18e81d](https://github.com/reanahub/reana-ui/commit/c18e81ded87db6fbbbf06237d747f9655e0e5cc9)), closes [#379](https://github.com/reanahub/reana-ui/issues/379)

### Code refactoring

* **docs:** move from reST to Markdown ([#391](https://github.com/reanahub/reana-ui/issues/391)) ([8d58277](https://github.com/reanahub/reana-ui/commit/8d582775ab1a0779601e37f9b9498f76cc5ce4cd))

### Continuous integration

* **commitlint:** addition of commit message linter ([#380](https://github.com/reanahub/reana-ui/issues/380)) ([1c9ec74](https://github.com/reanahub/reana-ui/commit/1c9ec7493a28c8c482acb6a90e4c4baf16bf9507))
* **commitlint:** allow release commit style ([#400](https://github.com/reanahub/reana-ui/issues/400)) ([426a2b0](https://github.com/reanahub/reana-ui/commit/426a2b0c3c401c52a3ad39fa7d5c5d3834eb2082))
* **commitlint:** check for the presence of concrete PR number ([#390](https://github.com/reanahub/reana-ui/issues/390)) ([e938f60](https://github.com/reanahub/reana-ui/commit/e938f60440bb8c48ac8f00637e44d5f34980137e))
* **release-please:** initial configuration ([#380](https://github.com/reanahub/reana-ui/issues/380)) ([db2e82b](https://github.com/reanahub/reana-ui/commit/db2e82b454ba80b93895835e7c95ae96f3ff5dc9))
* **release-please:** switch to `simple` release strategy ([#383](https://github.com/reanahub/reana-ui/issues/383)) ([2c64085](https://github.com/reanahub/reana-ui/commit/2c64085dd8dc70ceaf775b527f5467ae297e09e5))
* **release-please:** update version in package.json and Dockerfile ([#385](https://github.com/reanahub/reana-ui/issues/385)) ([5d232af](https://github.com/reanahub/reana-ui/commit/5d232aff36d1f795df1fc8736ae3825a2b763750))
* **shellcheck:** exclude node_modules from the analyzed paths ([#387](https://github.com/reanahub/reana-ui/issues/387)) ([8913e4d](https://github.com/reanahub/reana-ui/commit/8913e4dd58250bf30318539c8f75abda0b024e43))
* **shellcheck:** fix exit code propagation ([#390](https://github.com/reanahub/reana-ui/issues/390)) ([7b5f29e](https://github.com/reanahub/reana-ui/commit/7b5f29ebc604a2d27d76f8a51b437c3e561fec32))

### Documentation

* **authors:** complete list of contributors ([#396](https://github.com/reanahub/reana-ui/issues/396)) ([814d68e](https://github.com/reanahub/reana-ui/commit/814d68ef5e2103a5f33e0dcf97bd8ffd777db78f))

## 0.9.3 (2023-12-12)

* Adds metadata labels to Dockerfile.
* Changes version of NGINX Docker image from 1.19 to 1.25.

## 0.9.2 (2023-12-06)

* Adds automated multi-platform container image building for amd64 and arm64 architectures.
* Adds option to delete all the runs of a workflow.
* Adds form to generate the launcher URL of any user-provided analysis, together with the markdown snippet for the corresponding Launch-on-REANA badge.
* Changes the Launch-on-REANA page to improve how workflow parameters are shown by displaying them inside a table.
* Changes the Launch-on-REANA page to show improved validation warnings which also indicate where unexpected properties are located in the REANA specification file.
* Changes version of Node.js Docker image from 16 to 18.
* Fixes container image building on the arm64 architecture.

## 0.9.1 (2023-09-27)

* Adds support for previewing PDF files present in a workflow's workspace.
* Adds support for previewing ROOT files present in a workflow's workspace.
* Adds support for signing-in with a custom third-party Keycloak instance.
* Adds a new menu item to the workflow actions popup to allow stopping running workflows.
* Changes the workflow deletion message to clarify that attached interactive sessions are also closed when a workflow is deleted.
* Changes the workflow progress bar to always display it as completed for finished workflows.
* Changes the interactive session notification to also report that the session will be closed after a specified number of days of inactivity.
* Changes the workflow-details page to make it possible to scroll through the list of workflow steps in the job logs section.
* Changes the workflow-details page to not automatically refresh the selected job when viewing the related logs, but keeping the user-selected one active.
* Changes the page titles to conform to the same sentence case style.
* Changes workspace file preview to support customisable maximum file size limit allowed for previewing.
* Changes nginx configuration to save bandwidth by serving gzip-compressed static files.
* Changes the launcher page to show warnings when validating the REANA specification file of the workflow to be launched.
* Changes the launcher page to allow showing custom demo examples.
* Fixes calculation of workflow runtime durations for stopped workflows.

## 0.9.0 (2023-01-19)

* Adds Launch on REANA page allowing the submission of workflows via badge-clicking.
* Adds notifications to inform users when critical levels of quota usage is reached.
* Adds 404 Not Found error page.
* Adds tab titles to all the pages.
* Changes OAuth configuration to enable the new CERN SSO.
* Changes the workflow-details page to show the logs of the workflow engine.
* Changes the workflow-details page to show file sizes in a human-readable format.
* Changes the workflow-details page to show the workspace's retention rules.
* Changes the workflow-details page to show the duration of the workflow's jobs.
* Changes the workflow-details page to display a label of the workflow launcher URL remote origin.
* Changes the workflow-details page to periodically refresh the content of the page.
* Changes the workflow-details page to refresh after the deletion of a workflow.
* Changes the workflow-list page to add a way to hide deleted workflows.
* Changes the workflow-list page to add new workflows sorting options by most used disk and cpu quota.
* Changes the deletion of a workflow to always clean up the workspace.
* Changes the announcements to support limited HTML markup.
* Fixes redirection chain for non-signed-in CERN SSO users to access the desired target page after sign-in.
* Fixes `fetchWorkflow` action to fetch a specific workflow instead of the entire user workflow list.
* Fixes the ordering by size of the files showed in the `Workspace` tab of the workflow-details page.

## 0.8.2 (2022-02-15)

* Changes `node-sass` dependency to version 7.

## 0.8.1 (2022-02-02)

* Adds support for HTML preview of workspace files.
* Adds search by name in workflow file list page.
* Adds support for Create React App v5.
* Changes cluster health status page to represent availability instead of usage.
* Changes Docker image Node version from 12 to 16.

## 0.8.0 (2021-11-22)

* Adds user quota usage pie charts in Profile page.
* Adds a more generic notifications system.
* Adds a way to open, list and closes interactive sessions.
* Adds the possibility of deleting workflows to save disk space.
* Adds filtering by status and search by name in workflow list page.
* Adds import aliases.
* Adds cluster health status page.

## 0.7.2 (2021-02-04)

* Adds option to require user email confirmation after sign-up.
* Adds option to display CERN Privacy Notice for CERN installations.
* Changes notification system to improve sign-in and sign-up messages.

## 0.7.1 (2020-11-24)

* Fixes error handling behaviour for several server-side exceptions.

## 0.7.0 (2020-10-20)

* Adds user profile page.
* Adds local user forms for sign-in and sign-up functionalities.
* Adds home page suitable for standalone vs CERN deployments.
* Adds page refresh button to workflow detailed page.
* Adds favicon to the web interface pages.
* Adds basic theme scaffolding.
* Adds announcement configuration to easily display messages on the web interface.
* Adds pagination on the workflow list and workflow detailed pages.
* Fixes loading workflow indicator.
* Fixes displaying of non-existing workflows.
* Fixes file preview functionality experience to allow/disallow certain file formats.
* Fixes workflow specification display to show runtime parameters.
* Fixes display of footer links in case they are not set during deployment.
* Changes configuration to dynamically detect URL.
* Changes main loader of the web interface.
* Changes workflow list page and all the code base to use hooks everywhere.
* Changes pre-requisites to node version 12 and latest npm dependencies.
* Changes polling to improve performance.
* Changes default font to Open Sans.
* Changes code formatting to respect updated `prettier` version coding style.
* Changes documentation to single-page layout.

## 0.6.0 (2019-12-20)

* Basic login/user page using CERN SSO.
* Simple user page showing user access token.
* Adds GitLab projects integration.
* Allows enabling/disabling GitLab project integration.
* Improves UX in projects page.
* Adds state management with Redux.
* Includes SASS and CSS-modules support.
* Loads config from server and store it in Redux state.

## 0.3.0 (2018-07-04)

* Initial public release.
