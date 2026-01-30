import { Outlet, useLoaderData, useRouteError } from "@remix-run/react";
import { boundary } from "@shopify/shopify-app-remix/server";
import { AppProvider } from "@shopify/shopify-app-remix/react";
import polarisStyles from "@shopify/polaris/build/esm/styles.css?url";
import Pricing from "./app.pricing";
import { authenticate, ANNUAL_PLAN } from "../shopify.server";
import { json } from "@remix-run/node";
import { Text } from "@shopify/polaris";

export const links = () => [{ rel: "stylesheet", href: polarisStyles }];

export const loader = async ({ request }) => {
  // Log at the beginning to verify function execution
  console.log('Loader function started');

  const { billing } = await authenticate.admin(request);
  console.log('Authentication successful');

  const billingCheck = await billing.check({
    plans: [ANNUAL_PLAN],
    isTest: process.env.TEST_MODE === 'true',
    onFailure: () => {
      console.log('Billing check failed');
      throw new Error('No subscription found');
    },
  });

  console.log('Billing check passed:', billingCheck);

  const subscription = billingCheck.appSubscriptions[0];

  // console.log(`Shop is on ${subscription?.name} (id ${subscription.id})`);


  return json({ apiKey: process.env.SHOPIFY_API_KEY || "", billing, plan: subscription });
};

export default function App() {
  const { apiKey } = useLoaderData();

  return (
    <AppProvider isEmbeddedApp apiKey={apiKey}>
      <Text alignment="center" variant="headingMd">Welcome to jom einvoice app!</Text>
      <Pricing />
      {/* <Outlet /> */}
    </AppProvider>
  );
}

// Shopify needs Remix to catch some thrown responses, so that their headers are included in the response.
export function ErrorBoundary() {
  return boundary.error(useRouteError());
}

export const headers = (headersArgs) => {
  return boundary.headers(headersArgs);
};
