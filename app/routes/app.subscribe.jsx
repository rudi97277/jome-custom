import { authenticate, ANNUAL_PLAN } from "../shopify.server";
import { redirect } from "@remix-run/node";


export const loader = async ({ request }) => {
  const { billing, session } = await authenticate.admin(request);
  let { shop } = session;
  let myShop = shop.replace(".myshopify.com", "");

  // Check if already subscribed
  const billingCheck = await billing.check({
    plans: [ANNUAL_PLAN],
    isTest: process.env.TEST_MODE === 'true'
  });

  // If already subscribed, redirect to pricing page
  if (billingCheck.appSubscriptions.length > 0) {
    return redirect('/app');
  }

  await billing.require({
    plans: [ANNUAL_PLAN],
    isTest: process.env.TEST_MODE === 'true',
    onFailure: async () => billing.request({
      plan: ANNUAL_PLAN,
      isTest: process.env.TEST_MODE === 'true',
      // returnUrl: `https://admin.shopify.com/store/${myShop}/apps/${process.env.APP_NAME}/app`,
      // returnUrl: `https://7d61ca2ac450.ngrok-free.app/integrations/auth/shopify?shop=${myShop}.myshopify.com`,
      returnUrl: `${process.env.LARAVEL_APP_URL || process.env.HOST}/integrations/auth/shopify?shop=${myShop}.myshopify.com`,
    }),
  });
};