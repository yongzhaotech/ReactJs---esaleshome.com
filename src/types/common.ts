export type Identifier = string | number;

export type IDPMetadata = {
    issuer: string;
    authorization_endpoint: string;
    token_endpoint: string;
    jwks_uri: string;
};
