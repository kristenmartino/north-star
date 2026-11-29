// Links into the other study apps. Link, never copy (Decision 22 and the topic homes in claude/study-apps-index.md).
// Each address must be checked in that app's repo before it is added here (Measured, with the date and commit).
// build.js refuses a lesson or sim link whose key is not here. Empty to start (Phase 1).
'use strict';
const DR = 'https://claude.ai/artifact/1kZMmGtxwBPidFEo3Uwfea',   // Dry Run
  GC = 'https://claude.ai/artifact/FA9wJXoytrZgYyirLzyhtC',        // Going Concern
  IA = 'https://claude.ai/artifact/QYnRq1waW4tqzRKHHVBD7H',        // Inspect & Adapt
  RR = 'https://claude.ai/artifact/KykV6ysX5EGn7ayaYZt6xy';        // Run Rate
module.exports = {};
// The app bases, for entries added later: e.g. 'dr-fn-08': ['Dry Run: CAC payback (FN-08)', DR + '#dk-fn-08'].
Object.defineProperty(module.exports, 'BASES', { value: { DR, GC, IA, RR }, enumerable: false });
