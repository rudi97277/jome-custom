import { useLoaderData, useRouteError } from "@remix-run/react";
import { boundary } from "@shopify/shopify-app-remix/server";
import { AppProvider } from "@shopify/shopify-app-remix/react";
import polarisStyles from "@shopify/polaris/build/esm/styles.css?url";
import { authenticate } from "../shopify.server";
import { json } from "@remix-run/node";
import {
  Page,
  Layout,
  Text,
  Card,
  BlockStack,
  List,
  InlineGrid,
  Box,
  Divider,
  Button
} from "@shopify/polaris";
import RedirectButton from "./app.connect";

export const links = () => [{ rel: "stylesheet", href: polarisStyles }];

export const loader = async ({ request }) => {
  // Log at the beginning to verify function execution
  console.log('Loader function started');

  const { session } = await authenticate.admin(request);

  const { shop } = session;
  const connectUrl = `${process.env.LARAVEL_APP_URL || process.env.HOST}/integrations/auth/shopify?shop=${shop}&code=${session.accessToken}`;

  console.log('Authentication successful');

  return json({ apiKey: process.env.SHOPIFY_API_KEY || "", connectUrl });
};

export default function App() {
  const { apiKey, connectUrl } = useLoaderData();

  return (
    <AppProvider isEmbeddedApp apiKey={apiKey}>
      <Page>
        <BlockStack gap="500">
          <Layout>
            <Layout.Section>
              <Card rounded>
                <BlockStack gap="400">
                  <Text alignment="center" variant="headingXl">
                    Welcome to Jom eInvoice App!
                  </Text>
                  <Text alignment="center" variant="bodyLg" tone="subdued">
                    Malaysia's Top e-Invoicing Software Provider for SMEs & Large Enterprises.
                    LHDN-Compliant e-Invoice Solution.
                  </Text>
                  <Box paddingBlockStart="200" paddingBlockEnd="200">
                    <BlockStack align="center" inlineAlign="center">
                      <RedirectButton url={connectUrl} />
                    </BlockStack>
                  </Box>
                </BlockStack>
              </Card>
            </Layout.Section>

            <Layout.Section>
              <BlockStack gap="400">
                <Text variant="headingLg" as="h2">Key Features</Text>
                <InlineGrid columns={{ xs: 1, sm: 1, md: 3 }} gap="400">
                  <Card>
                    <BlockStack gap="200">
                      <Text variant="headingMd" as="h3">Seamless Integration</Text>
                      <Text as="p" variant="bodyMd">
                        Integrates seamlessly with existing systems — no overhaul required.
                        Connect your POS, ERP (SAP, Oracle, Microsoft Dynamics), or eCommerce platform (Shopify, WooCommerce).
                      </Text>
                    </BlockStack>
                  </Card>
                  <Card>
                    <BlockStack gap="200">
                      <Text variant="headingMd" as="h3">LHDN Compliance</Text>
                      <Text as="p" variant="bodyMd">
                        Auto-TIN Verified from LHDN. Ensure compliance and accuracy with automatic Tax Identification Number verification.
                        Submit directly to LHDN MyInvois system with one click.
                      </Text>
                    </BlockStack>
                  </Card>
                  <Card>
                    <BlockStack gap="200">
                      <Text variant="headingMd" as="h3">Comprehensive Management</Text>
                      <Text as="p" variant="bodyMd">
                        Monitor and Manage from Your Dashboard. Track e-Invoice status, handle purchase and sales invoices.
                        Automate e-Invoice requests and consolidated submissions.
                      </Text>
                    </BlockStack>
                  </Card>
                </InlineGrid>
              </BlockStack>
            </Layout.Section>

            <Layout.Section>
              <Card>
                <BlockStack gap="200">
                  <Text variant="headingMd" as="h3">Why Choose Jom eInvoice?</Text>
                  <List>
                    <List.Item>Handles millions of invoices through a reliable system for corporations in Malaysia.</List.Item>
                    <List.Item>Everything works together: POS, ERP, CRM, and eCommerce.</List.Item>
                    <List.Item>Stay updated with the latest e-Invoicing regulations in Malaysia.</List.Item>
                    <List.Item>Trusted by 60+ Phase 1 companies.</List.Item>
                  </List>
                </BlockStack>
              </Card>
            </Layout.Section>

          </Layout>
        </BlockStack>
      </Page>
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
