# Optional real identity-provider integration

This exercise is learner work that you opt into, separate from the offline baseline. Use only a training tenant and application you are authorized to use, with your own made-up accounts. It needs the chosen provider's current official setup instructions. It also needs a maintained OIDC client library and API validator library for your real framework. Do not target other users or services. Do not write a fake JWT signature or verifier to make the evidence look complete.

## Record the setup before running the lab

Record:

- the provider and the training issuer
- the framework and library versions
- the client type, public or confidential
- the exact allowed redirect URI
- the document API's audience
- the smallest scopes you request
- the supported authorization-code flow with PKCE S256
- how identities map to principals

Record the names of configuration values, never the secret values. A confidential client's credential stays on the server. Choose the HTTPS development setup that the provider documents. Any allowed loopback exception must match that provider's or library's official instructions. Avoid broad wildcard redirects, and do not put a confidential secret in browser code.

Let the library manage discovery and trusted key configuration, redirect and correlation handling, code redemption, token validation and creating the session. For the client, validate the ID token under OIDC Core. For the API, validate the access token's documented format, issuer, audience, lifetime and purpose. Opaque tokens use the provider's documented mechanism. Treat decoded claims as untrusted until validation succeeds. Map issuer plus subject to an internal account and tenant, then call the object policy boundary. The offline Principal constructor gives tests an identity that is already authenticated. It does not check credentials.

## Required test matrix

| Case | Expected boundary | Evidence |
|---|---|---|
| A fresh code with matching PKCE and correlation, for the real owner | a valid identity, and the document read is allowed | the cleaned-up library outcome, plus the HTTP result |
| A valid identity, but another owner or tenant | object policy denies without private contents | the route's denial, and unchanged state |
| Wrong issuer or audience | the validator rejects it | the case ID and the outcome category, with no token |
| Expired token or tampered signature | the validator rejects it | the case ID and the outcome |
| Wrong token purpose or an algorithm that is not allowed | the validator rejects it under its configured contract | the case ID, plus the library configuration and version |
| A reused authorization code or the wrong verifier | the server or library rejects the redemption | the cleaned-up provider outcome |
| Mismatched callback state, or OIDC nonce where required | the client or library rejects the correlation | the cleaned-up outcome |
| Key rotation that the provider supports | the validator follows the documented policy for refreshing trusted keys | only the key ID before and after, plus the outcomes |
| Logout or account revocation | old sessions and tokens behave under the documented provider and API policy | note the limits of revoking self-contained tokens |

Set the expected outcomes before you run anything. Generate malformed cases only against the chosen training app, through supported test tooling. Record the HTTP and library outcomes you observe, and whether each test could really run. Do not swap in a dictionary of invented claims for cryptographic verification. Show as few tokens and credentials as you can in terminal output, reports, recordings and logs.

## Completion and cleanup

Document the browser cookie and CSRF route integration separately. Include the HTTPS attributes, the methods that change state and the denied changes. Revoke temporary client credentials and sessions. Remove only the training application and resources you created under your authorization. Follow the provider's documented cleanup, and keep the cleaned-up evidence. A library or provider setup that cannot run stays marked as not run, with the exact missing prerequisite stated. This course does not set up a provider, pin one adapter package for everyone or certify a deployment.
