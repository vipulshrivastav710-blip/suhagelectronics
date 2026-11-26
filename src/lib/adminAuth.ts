function constantTimeEqual(actual: string, expected: string): boolean {
  let mismatch = actual.length ^ expected.length;
  const maxLength = Math.max(actual.length, expected.length);

  for (let index = 0; index < maxLength; index += 1) {
    mismatch |=
      (actual.charCodeAt(index) || 0) ^ (expected.charCodeAt(index) || 0);
  }

  return mismatch === 0;
}

function decodeBasicCredentials(header: string | null): {
  username: string;
  password: string;
} | null {
  const match = header?.match(/^Basic\s+([A-Za-z0-9+/]+={0,2})$/i);
  if (!match) {
    return null;
  }

  try {
    const binary = atob(match[1]);
    const bytes = Uint8Array.from(binary, (character) =>
      character.charCodeAt(0)
    );
    const decoded = new TextDecoder().decode(bytes);
    const separator = decoded.indexOf(":");
    if (separator < 0) {
      return null;
    }

    return {
      username: decoded.slice(0, separator),
      password: decoded.slice(separator + 1),
    };
  } catch {
    return null;
  }
}

export function getAdminAuthStatus(headers: Headers): {
  configured: boolean;
  authorized: boolean;
} {
  const expectedUsername = process.env.ADMIN_BASIC_AUTH_USERNAME;
  const expectedPassword = process.env.ADMIN_BASIC_AUTH_PASSWORD;
  const configured = Boolean(expectedUsername && expectedPassword);

  if (!configured || !expectedUsername || !expectedPassword) {
    return { configured: false, authorized: false };
  }

  const credentials = decodeBasicCredentials(headers.get("authorization"));
  if (!credentials) {
    return { configured: true, authorized: false };
  }

  const usernameMatches = constantTimeEqual(
    credentials.username,
    expectedUsername
  );
  const passwordMatches = constantTimeEqual(
    credentials.password,
    expectedPassword
  );

  return {
    configured: true,
    authorized: usernameMatches && passwordMatches,
  };
}
