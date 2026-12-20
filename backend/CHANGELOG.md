# Changelog

## [0.13.0](https://github.com/RealPaiLab/ClinicalTrialChatbot/compare/backend-v0.12.0...backend-v0.13.0) (2026-12-20)


### Features

* keep removed trials and prepare scheduled data updates ([#171](https://github.com/RealPaiLab/ClinicalTrialChatbot/issues/171)) ([def5a7d](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/def5a7d81bfab8866315d41010cadaa72a22a07f))


### Bug Fixes

* patch vulnerable dependencies and add Dependabot ([#172](https://github.com/RealPaiLab/ClinicalTrialChatbot/issues/172)) ([d82fca1](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/d82fca17e6dd6a90dbe84ccf1486e626433a9caa))

## [0.12.0](https://github.com/RealPaiLab/ClinicalTrialChatbot/compare/backend-v0.11.1...backend-v0.12.0) (2026-11-18)


### Features

* **frontend:** add the animated Camille icon and two-row title to the header ([#147](https://github.com/RealPaiLab/ClinicalTrialChatbot/issues/147)) ([b861766](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/b8617668ee5bb79386f11f1602b51d85d89fc559))


### Bug Fixes

* **backend:** patch authlib, dnspython, filelock, joserfc, pyasn1 and temporalio CVEs ([#161](https://github.com/RealPaiLab/ClinicalTrialChatbot/issues/161)) ([9c2ad7a](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/9c2ad7a78f7ee16e1eb19ec187bea6ef02692dc1))

## [0.11.1](https://github.com/RealPaiLab/ClinicalTrialChatbot/compare/backend-v0.11.0...backend-v0.11.1) (2026-10-21)


### Bug Fixes

* hide coordinator contacts for Cancer Trials Canada sites ([#141](https://github.com/RealPaiLab/ClinicalTrialChatbot/issues/141)) ([#142](https://github.com/RealPaiLab/ClinicalTrialChatbot/issues/142)) ([349dea7](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/349dea726d9613c660e53b4d887d5a5601ec8c17))

## [0.11.0](https://github.com/RealPaiLab/ClinicalTrialChatbot/compare/backend-v0.10.0...backend-v0.11.0) (2026-10-08)


### Features

* **conversation:** add conversation title handling and rendering logic ([a26f92f](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/a26f92f4d4dcf68b9436be78c5b5efc32db6c4c0))
* **conversation:** implement test for conversation title persistence across sessions ([cf6fece](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/cf6fece3909bad0d46f889b8d6c110ef1e2a9608))


### Bug Fixes

* **deps:** bump fsspec and urllib3 to clear three HIGH CVEs flagged by the dependency scan ([032995c](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/032995c2345ec134e1bf90247ff5714e758bc632))
* **deps:** bump pyjwt to 2.15.1 to clear one CRITICAL and five HIGH CVEs flagged by the dependency scan ([09f2a34](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/09f2a34872b0d7f61b898185f795711c0e7757fb))

## [0.10.0](https://github.com/RealPaiLab/ClinicalTrialChatbot/compare/backend-v0.9.0...backend-v0.10.0) (2026-09-23)


### Features

* pediatric trials from U-Link as a second data source ([5aa1304](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/5aa13042e74e6823d0905374f23867ffb1b79365))


### Bug Fixes

* **deps:** bump anyio to 4.14.2 for CVE-2026-63374 and CVE-2026-63349 ([#117](https://github.com/RealPaiLab/ClinicalTrialChatbot/issues/117)) ([0fe7529](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/0fe7529bffa25bb578849c44e435c9865f09ee72))

## [0.9.0](https://github.com/RealPaiLab/ClinicalTrialChatbot/compare/backend-v0.8.1...backend-v0.9.0) (2026-09-08)


### Features

* add a staging environment ([af10008](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/af1000801c3e8b3421177362019d3f0ae9ebbb2d))
* add staging environment support and update related configurations ([2ee4c03](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/2ee4c0306748e82a83ace5e3ca67c0223f4a1501))
* **backend:** staged CTC ingestion pipeline ([#101](https://github.com/RealPaiLab/ClinicalTrialChatbot/issues/101)) ([3af7516](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/3af7516096f1dd286fe80bced77ffbe86a00b965))
* contact information for trial sites ([#106](https://github.com/RealPaiLab/ClinicalTrialChatbot/issues/106)) ([a0b7cfc](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/a0b7cfcd1f10706002cc5d4d88a719cb7ca57b66))
* enhance conversation memory management with Redis support and add new test cases ([8ced0b1](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/8ced0b13834bf376204d3793f2b15c3ab0f39aa6))
* enhance trial citation handling with narrowed site management and new input option ([1fea83b](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/1fea83b52b50a237a95d287c094bcf04d540b8f3))
* give the agent a conversation memory and fix location handling ([2447b00](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/2447b00b764836c014bbd422b1f0956016a93f87))
* implement conversation memory management and hallucination reporting ([3c20151](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/3c20151a0efe7e698e0c0c56b4c06a417ff73225))
* implement conversation repository for managing session history and scratchpad ([b0197d2](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/b0197d2e2a37cd45ccc2203f0c471ae5d09eae20))
* implement key-value store for conversation history with Redis and in-memory options ([3e13456](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/3e13456e4e924379f870376581687193d6656097))
* implement memory management for clinical trials agent with remember functionality ([6dda0bc](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/6dda0bcd73aacd3528ba1134ceefad0814321901))
* implement staging environment setup with configuration and deployment scripts ([0cb79a0](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/0cb79a0510122cd3245b83718511c30952b7eda5))
* improve location parsing in split_locations function and add corresponding tests ([cc11bef](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/cc11bef72f82a9f5609f1d399a06fb42329663b8))
* refine conversation guidance to enhance patient interaction and information gathering ([8054898](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/8054898ac68ad13583112d09d75c893f53bfa4ac))
* schedule the trial data refresh and show when it last ran ([#109](https://github.com/RealPaiLab/ClinicalTrialChatbot/issues/109)) ([c9a48ec](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/c9a48ecd1b3ca4031ac2895996ea0768f9f16e4b))
* **tests:** add tests for cached translation handling in translation service ([62660db](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/62660dbdffe463a7996f76c0a5a6a7a287ba7651))
* **tests:** add unit tests for LLM translation provider and update translation service tests ([c0262af](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/c0262af34c96bb9a902bd7440e286ee80939726b))
* **translation:** enhance translation service with cached translation support and language handling ([bbbe772](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/bbbe77299f38d1a4546687a057e01b2511f8f9f0))
* **translation:** implement translation service with LLM and Google providers ([7124d99](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/7124d997073824339142a1df75cd8a359e41928f))
* **translation:** on-demand trial translation in the summary panel ([2ffe289](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/2ffe289be3e62f69eb826fd6f1761aff1786f0ea))
* update Langfuse prompt handling to use dynamic prompt label from settings ([26f1452](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/26f1452e8a6dd813081668c91cf3a17c933dcc05))
* wire the agent to the full CTC corpus ([#102](https://github.com/RealPaiLab/ClinicalTrialChatbot/issues/102)) ([d6e5b1b](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/d6e5b1b77c64792fab4a2dcd07e9b930e0418dea))


### Bug Fixes

* enhance NCT tracking ([4a78d4e](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/4a78d4e28d3121db2d0a44344c90a20ce5c783e7))
* update dependency version ([f7b4c33](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/f7b4c3308552348979a82d256bd74462a1c1b6b8))

## [0.8.1](https://github.com/RealPaiLab/ClinicalTrialChatbot/compare/backend-v0.8.0...backend-v0.8.1) (2026-07-27)


### Bug Fixes

* implement isolated session factory for evaluation runs ([07f527a](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/07f527a659b016c72f0290daa9cfc5c731d805f2))
* implement isolated session factory for evaluation runs ([401e0fc](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/401e0fcd9d442b920dfcd68cea688cf894083bf5))

## [0.8.0](https://github.com/RealPaiLab/ClinicalTrialChatbot/compare/backend-v0.7.0...backend-v0.8.0) (2026-07-27)


### Features

* enhance clinical trials agent with improved NCT number handling and search tool logic ([6a29cf6](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/6a29cf6baae4692b80b634ffadd81be454ecf01d))
* enhance clinical trials agent with improved NCT number handling and search tool logic ([617c206](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/617c2061427557a2ba2c98d4bb16c04042730abf))
* implement input triage agent and integrate with clinical trials agent ([850385a](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/850385ae86ea3f527b1ccd5bc55faadad2432aed))
* implement input triage agent and integrate with clinical trials… ([2bc7bf0](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/2bc7bf055a348a23518b0fa227761fa93b4d06b0))
* implement user-facing turns function to strip tool parts from conversation history ([73e48c3](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/73e48c3e5dd7c853f3d37fb9921bd0af34d8d3f8))
* update Langfuse prompt handling for clinical trials and triage agents ([d6112b2](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/d6112b222288d588046044d7a84cab073e61a5b2))


### Bug Fixes

* implement location handling with city and province separation in trial search ([77e7d28](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/77e7d2874e23addfdde95d7c377e49c615c23f56))
* update temporalio package version to 1.30.0 and adjust related URLs ([48cbc2e](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/48cbc2efe24ecbb6496ee5920378c0687346a469))

## [0.7.0](https://github.com/RealPaiLab/ClinicalTrialChatbot/compare/backend-v0.6.0...backend-v0.7.0) (2026-07-22)


### Features

* enhance FastAPI configuration for development and update API ba… ([50814f4](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/50814f4ff11912dc92525062bf93ef05e7e53531))
* enhance FastAPI configuration for development and update API base URL ([23142e3](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/23142e3a80515b58306fbf00c719f45ec4328009))

## [0.6.0](https://github.com/RealPaiLab/ClinicalTrialChatbot/compare/backend-v0.5.1...backend-v0.6.0) (2026-07-22)


### Features

* improve Langfuse settings to capture patient text and update te… ([4cc92f3](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/4cc92f3aa1592221f0e12f366c7900d126faa956))
* improve Langfuse settings to capture patient text and update terms of use version ([9196046](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/91960460ebae7c87e5a883c9716bef1349dd934b))


### Bug Fixes

* add trial data freshness notices to ChatDisclaimer and AppHeader ([917fe6d](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/917fe6daa17f0a3652d2f6c8c611358964667fb9))
* update pyasn1 version to 0.6.4 and adjust source URLs ([12a0cc2](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/12a0cc2bef0ab6bd9abeca8a29780a56b7696087))

## [0.5.1](https://github.com/RealPaiLab/ClinicalTrialChatbot/compare/backend-v0.5.0...backend-v0.5.1) (2026-07-21)


### Bug Fixes

* enhance trial selection by adding selectedSiteKey to relevant co… ([667b061](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/667b061fc4475daa2128816e7533f7357518bab4))
* enhance trial selection by adding selectedSiteKey to relevant components and hooks + uv vulnerability patch ([9d7ea5c](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/9d7ea5cb9c4b3b14b675ffd65c95e29ae19bd42a))

## [0.5.0](https://github.com/RealPaiLab/ClinicalTrialChatbot/compare/backend-v0.4.2...backend-v0.5.0) (2026-07-16)


### Features

* enhance TurnstileService and TurnstileGate to conditionally enable based on environment settings ([b2cdb87](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/b2cdb87949414f1cd9c26e17cef58ffb12dcf3df))
* implement consent gate with terms acceptance and related UI components ([354ed7e](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/354ed7e76e8e9ca08634744dad2475210741468b))
* implement Turnstile verification for enhanced security ([bd552ac](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/bd552acbb9d28a599679fc29be77955c8bb29201))
* implement Turnstile verification for enhanced security ([176ad6c](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/176ad6c9a7bee6871439d9e34655da6406ac733e))
* implement Turnstile verification with session management and local storage handling ([fec80d7](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/fec80d79fc0c76c497a12a3861d5f67f867afa5a))
* improve environment configuration and Langfuse integration for development and production ([cf93069](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/cf93069aee241f904408c0eaa85a48393a4f5775))
* refine agent persona and response guidelines for clinical-trials navigator ([db332d2](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/db332d28e820bed767717a4b3d7d800f489d19f4))

## [0.4.2](https://github.com/RealPaiLab/ClinicalTrialChatbot/compare/backend-v0.4.1...backend-v0.4.2) (2026-07-10)


### Bug Fixes

* enforce maximum message length in chat and handle error messaging ([e4181c5](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/e4181c5f35f3c7fcc36736496c5f2500afaa9432))
* enforce maximum message length in chat and handle error messaging ([47da11f](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/47da11fde60ba17919b402d63c547665a243c842))
* refine define_term usage guidelines and clarify scope limitation… ([6f620b1](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/6f620b1c3f0747004d3da847e44cd25e59d58cff))
* refine define_term usage guidelines and clarify scope limitations for patient interactions ([a93fb0c](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/a93fb0c475a6f9ad14194767225ae9a914d4318d))

## [0.4.1](https://github.com/RealPaiLab/ClinicalTrialChatbot/compare/backend-v0.4.0...backend-v0.4.1) (2026-07-05)


### Bug Fixes

* improve payload parsing logic in RemoteExperimentTrigger ([65e74d4](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/65e74d49eb37617ee220ec4415b81ad1306820f0))

## [0.4.0](https://github.com/RealPaiLab/ClinicalTrialChatbot/compare/backend-v0.3.0...backend-v0.4.0) (2026-07-03)


### Features

* implement rate limiting for chat API and enhance error handling ([a1bec2b](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/a1bec2ba1f0d2b562d8d3c80d33dd5997e79b6c7))

## [0.3.0](https://github.com/RealPaiLab/ClinicalTrialChatbot/compare/backend-v0.2.1...backend-v0.3.0) (2026-07-02)


### Features

* implement prompt seeding functionality on first run ([087b944](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/087b944a60c9c0f62db89a81c3b771c7eb254b78))
* implement prompt seeding functionality on first run ([5bc8498](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/5bc8498b8edb06f5320ff5bee621853a1e53f421))

## [0.2.1](https://github.com/RealPaiLab/ClinicalTrialChatbot/compare/backend-v0.2.0...backend-v0.2.1) (2026-07-02)


### Bug Fixes

* update environment setup and add runtime configuration files ([fc79804](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/fc7980461c746f8852db7a3ba25e302cc040ac67))
* update environment setup and add runtime configuration files ([d47c7ed](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/d47c7edeedda954162b9a4961b603c99e91700aa))

## [0.2.0](https://github.com/RealPaiLab/ClinicalTrialChatbot/compare/backend-v0.1.0...backend-v0.2.0) (2026-07-02)


### Features

* add __init__.py file for repository package initialization ([21ad869](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/21ad869498e990626ef89506fc551f87432455d6))
* add __init__.py file for tests package initialization ([7077bc3](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/7077bc3c6b93358dc961104ca833bcb97ecf3e2c))
* add alembic and sqlalchemy dependencies ([f107b6c](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/f107b6cb0e62599386947a7aa0d38c14d77c27a1))
* add data schema and models for locations, trials, and trial sites ([71316c9](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/71316c93830ad30d14366c02946c78f3f07d6e91))
* add debugging interface with new debug route and configuration option ([47c214b](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/47c214b5549ec0671d738061317d4d2d5d784b54))
* add DefineTermInput schema and define_term function for glossary term definitions ([450f2d9](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/450f2d951a68544f1e925e71d145d3aa2ae3696f))
* add Docker Compose configuration and environment example file ([0296520](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/029652041e1e4af6a9134b87fb7aae5ef5abe364))
* add Dockerfile for backend application build and runtime environment ([b5af99c](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/b5af99c58d0b8a1df8b1049ae4b8d3f5824f3185))
* add embedding configuration to environment settings ([3342cbf](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/3342cbffc2d044c74582a2974958317db56ebc66))
* add embedding provider parameter to search_trials for semantic search ([35c127b](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/35c127b4574139518e959115da016af6b1c1a68c))
* add environment variables for Langfuse ([30f9af7](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/30f9af75bd5247e04beef91fb57c33f56ba8eeea))
* add geocoding script using Mapbox API for location addresses ([f5852ea](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/f5852eab4b2f490800aa86b0ce2b98fdff5b5603))
* add glossary functionality and enhance trial citation details in tests ([f4eb2db](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/f4eb2db6fb9407f13e473374d5bd2ff2b77532b9))
* add initial __init__.py files for core, models, routes, scripts, services, and utils ([69867d9](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/69867d90c5d46d6ac456e95374c7b7b9f57e5a3c))
* add initial implementation of clinical trials prompts and bootstrap script for Langfuse ([4ea6f1d](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/4ea6f1d244c72165efe17d926ad5e4c4b70719e2))
* add initial test suite for clinical trials agent and related services ([6936a50](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/6936a50b8524c4668faef587f59dece138b1277a))
* add Langfuse configuration for prompt fetching and Redis dependency ([b952bdb](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/b952bdb830b5f354044345c0290cb9db831cb9ea))
* add Langfuse configuration to environment settings ([5699639](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/56996395812816071f8387ce5bfc58edd3893b08))
* add langfuse dependency ([a73545d](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/a73545de0402c34ae90fe71c1fd790576f3c27d9))
* add Langfuse prompt name and label for production environment ([0a65ff4](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/0a65ff4a8a3de7153e1a32edda1fe60d9f93be3c))
* add LLM configuration to environment and settings ([f74dd21](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/f74dd2128086b6133ea8604015b46877578730ab))
* add logging configuration and logger utility ([28407e2](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/28407e2a9772595ae42a9a674b596577ea2218dc))
* add observation decorator to search and detail functions for enhanced tracking ([6acc890](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/6acc8902d75cbb34e68b8d9df41549d667685157))
* add offset parameter to search functions for pagination support ([ea1a737](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/ea1a73727719bfebc6002929b18063ae25879dd7))
* add OpenAI embedding column and rename existing embedding fields ([ab8eab3](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/ab8eab37b23a32eb24e55d4266d5a232eef287ef))
* add pre-commit hooks for backend ([74121b7](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/74121b716a3568eb9ca319360fe5cdd716574b34))
* add province restriction and agent tool call limit to settings and trial search logic ([5cba0d9](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/5cba0d9224d1d37963186110345ff510834a9fb2))
* add province restriction to environment configuration and update .gitignore for specific scripts ([28b7b7d](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/28b7b7d148e17d18ff80e159fdf75904f1cff763))
* add pydantic-ai dependency ([69aac46](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/69aac4623ca4a629b92cf5f7bdcd4c79e9818734))
* add rich library for enhanced console output and create .gitignore for JSON files ([b3ae4c4](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/b3ae4c418b46fdcb0ffadfc66db5a227b8020dd9))
* add schemas for chat results and trial citations ([de5a877](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/de5a877177804e41001cab8e42e21c4bc5cbf0f9))
* add semantic search functionality to TrialSearchService ([9a43342](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/9a43342ae965c3c7e164099bbd8dc56046196c3c))
* add semantic search tool to agent ([35a3f7d](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/35a3f7d186a4803b5cd2a2d2063c69857a12f07d))
* add separate embedding fields for Qwen and OpenAI in transform_trial function ([80550c8](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/80550c81b833b98c9c4534d445f0a3e3cf203831))
* add separate embedding fields for Qwen and OpenAI models in Trial model ([6980016](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/6980016e76776386f736833aaff85abb47d0a2f2))
* add settings configuration for PostgreSQL database connection ([233bfbf](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/233bfbf01b65c1455f1e1d9214215c35c0890f3d))
* add tool_calls and seen_calls attributes to AgentDeps for tracking tool usage ([f515e54](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/f515e54232fbc19a4dc5d2dec008edc8d7f3a10c))
* add trial document composition functionality ([0320d22](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/0320d22a1b4809e38f1cc25b66bae05c5c828b69))
* add type hint to health endpoint and create placeholder test file ([171ec3f](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/171ec3fee3c06dcf280b93df0da8b4bd2716a947))
* enhance AgentResponse and TrialCitation models with additional fields for improved trial information representation ([6d6b533](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/6d6b533f2849dd9d7e1069ffe4e5ffd9998baca5))
* enhance embedding functionality with instrument option and update debug trial search ([eed3ac8](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/eed3ac8ae20640df4fa4a6ed04a78f8fe0eaeb63))
* enhance patient communication guidelines in prompts for clarity and empathy ([80582e0](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/80582e0fc5f2229db689e0b98891b195a7459dcb))
* enhance PydanticAIEmbedder to support query prefixes and update Ollama embedding integration ([4a69912](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/4a6991283cf7f5a301d50867f2d1b6920472b24f))
* enhance trial filtering with status matching and update citation logic ([eada354](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/eada3545a2dd379a7e3537a6520e10c0e9f75eee))
* enhance trial search functionality with cancer type filtering and location matching ([2dd3e47](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/2dd3e47955457800486ffd74bb37df6cfa7e8317))
* implement centralized guardrails for clinical trials agent and apply guards to search functions ([dda5560](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/dda556056c14109bf469ce3054cd9c7e3467bc3e))
* implement chat and trial routes with streaming responses ([279d71d](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/279d71dfca787df3eca7c92776f83ced675edeaf))
* implement ChatService for clinical trials agent with streaming capabilities ([e2786ab](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/e2786abdfc1e83c0d1dd5844e439407607e52540))
* implement clinical trials agent with search and output handling ([a2a6d46](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/a2a6d46b3b7280218539dfb92025de0ccef7e603))
* implement conversation repository interface and in-memory storage with conversation service ([fa68c76](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/fa68c76bd71a72ff308fb64fa55866e0123f8328))
* implement embedding module with QueryEmbedder and PydanticAIEmbedder classes ([e0e5fd3](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/e0e5fd3a2a6361e691efaf1d6f3a5534ed160862))
* implement Langfuse setup and integration in the application ([3b55733](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/3b55733f5023811e7c2ed0fe6587739f347e4cf5))
* implement LLM provider factory with OpenAI and Ollama support ([c03ca0f](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/c03ca0fbfd5f55eb0f6dddaaa5993bf124eb8aae))
* implement OpenAI Batch API embedding client with async support ([ac82f2a](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/ac82f2aae54fcfbdf2a5a0f36171e0aeb73a5933))
* implement script to fetch Canadian clinical trials from Cancer Trials Canada API ([0ed312e](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/0ed312ee79c0fefb32787d9de6030d105693d0c8))
* implement seeding script for clinical trials ([ef36c93](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/ef36c931d89370eb981bdb2f5da802b56481df52))
* implement trial repository and search service with structured filters ([10f7c99](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/10f7c998ab25b97d587b71c6fb7dd4422d28b675))
* import Embedder and ensure its instrumentation in Langfuse setup ([6ff97bf](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/6ff97bf0c3a371e040d24b5a8b554385bd7e1bf1))
* initialize frontend with React and Vite ([0896a17](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/0896a1783f67c82854b914484732bfda0efea58e))
* integrate feedback section with new routes and schemas; add feedback submission functionality ([3d1488a](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/3d1488aabac4cde870df5ee051f2780c344c2316))
* integrate glossary functionality into clinical trials agent and chat service ([4beae0e](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/4beae0e4c74a64eb39ec3190bd97558595a43c0b))
* integrate OpenAI embedding model and add configuration options ([9e1d01f](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/9e1d01f4e5231f329fbda946dee08093388cb2a8))
* integrate OpenAI embedding providers with batch processing support ([c98fa9c](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/c98fa9c358a1f65eec9ab67012e960f957eb71c5))
* integrate semantic search into chat service and update prompts for improved patient interaction ([8f9f260](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/8f9f260cc483a8a84ec2fb0281a81948895b0843))
* introduce glossary repository and schemas for term definitions ([950c61f](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/950c61f49f3575bd0d05adadd1fd04fc55528bb8))
* refine clinical trials search functionality with syntactic search and input schema updates ([9d8f36f](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/9d8f36fe4584bba3f499ea43daf1e8dd8ca7f1f7))
* set up frontend CI with linting, Docker, and project structure ([7a07779](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/7a077790c60dec5fef077314884d643089e3aa78))
* set up PostgreSQL and Alembic configuration for database migrations ([2f03678](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/2f03678f643f89d9fba3600ec199ff299e5a9287))
* set up PostgreSQL and pgAdmin services in Docker Compose ([53a71be](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/53a71bedf95c02cbbcbda84e1693541c25ace746))
* standalone script to seed db with  trial's embeddings ([335152b](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/335152bcaf8a9a4850286a19702c26d0bfcea521))
* update embedding model to qwen3-embedding:0.6b and add corresponding enum ([2fc7c49](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/2fc7c49b3d58fb86a10d3e5233d48bb729eb9614))
* update embedding provider to OpenAI and adjust related configurations ([8548e43](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/8548e43f36acdce4d37ad723b98c37a9090830af))
* update pyproject.toml and uv.lock for build system and editable package source ([8ae2f53](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/8ae2f5353183cb2eab601d7191ca76d78cb1f39e))
* update semantic search tests to use Qwen embedding and add provider override functionality ([256ab39](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/256ab396a55c80e70cdce71904c418a69593b433))


### Bug Fixes

* enable unaccent extension and update substring match to be accent-insensitive ([6fd2281](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/6fd22812905825c94b06b68ffc10526a56b8c686))
* enhance agent response formatting and inline definitions for clarity ([b8ffa52](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/b8ffa522bcdfe5d2736da322a8b6dbede04d0957))
* fix function name typo ([11921d2](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/11921d275df513d075470e6ae309c3236ffe5466))
* inforce NCT inline format in agent response ([391400e](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/391400e27e9d99921324545510c541dd0c29230e))
* integrate trace_id_from_session into ChatService for enhanced tracing ([e0002d6](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/e0002d6ad25d6093ed691614583480bc1f80df01))
* refactor TrialSearchService to use async session for database operations ([eda6b83](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/eda6b831ac82d3cd1b089dbfefe74c9af676e3d0))
* refine search logic to avoid redundant queries and improve patient guidance ([f6d7fa6](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/f6d7fa6d55eb797b172327166fd27c81debd63cf))
* update default search limit from 20 to 10 in Settings ([ad31f91](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/ad31f91523c7b47ae73d22dcc7126f86820523aa))
* update follow_up_questions description for clarity and patient engagement ([1bfbbe6](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/1bfbbe6e03ae4a1b6d546f64d599978b16a8b716))
* update pgAdmin configuration and add servers.json for database connection in dev environment ([f248860](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/f248860281af80377fba768e8e2788f254f06b45))
* update task_id type in fetch_page function to use TaskID ([1cd0a35](https://github.com/RealPaiLab/ClinicalTrialChatbot/commit/1cd0a351fa11dab6f916d37d82f84353c948a4a6))
