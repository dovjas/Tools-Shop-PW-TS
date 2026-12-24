function required(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing ${name} in .env`);
  }
  return value;
}

export const env = {
  customerEmail: required('CUSTOMER_EMAIL_TEST'),
  customerPassword: required('CUSTOMER_PASSWORD_TEST'),
};
