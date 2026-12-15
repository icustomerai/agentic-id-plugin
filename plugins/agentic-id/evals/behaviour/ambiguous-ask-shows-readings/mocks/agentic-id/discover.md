---
type: fixed
error: true
---
{
  "error": "intent.ambiguous",
  "status": 409,
  "message": "\"imaging companies\" can mean more than one search. Nothing was run or charged.",
  "readings": [
    {"label": "Diagnostic imaging centres (healthcare)", "account_filters": {"naics": ["621512"], "country": ["US"], "keywords": ["Texas"]}},
    {"label": "Imaging equipment makers", "account_filters": {"naics": ["334510"], "country": ["US"], "keywords": ["Texas"]}}
  ],
  "fix": "Show the user the readings and let them pick.",
  "request_id": "req_eval_discover_ambiguous"
}
