import { redirect } from "@remix-run/node";
import { authenticate, ANNUAL_PLAN } from "../shopify.server";

export const loader = async ({ request }) => {
    console.log('Loader started');

    const { billing, session } = await authenticate.admin(request);
    console.log('Authentication successful');

    const billingCheck = await billing.check({
        plans: [ANNUAL_PLAN],
        onFailure: async () => billing.request({ plan: ANNUAL_PLAN }),
    });
    console.log('Billing check completed:', billingCheck);

    const subscription = billingCheck.appSubscriptions[0];
    console.log('Subscription:', subscription);

    if (!subscription) {
        console.log('No subscription found');
        return redirect("/app");
    }

    const cancelledSubscription = await billing.cancel({
        subscriptionId: subscription.id,
        isTest: process.env.TEST_MODE === 'true',
        prorate: true,
    });
    console.log('Subscription cancelled:', cancelledSubscription);

    const shop = session.shop;
    const returnUrl = `${process.env.LARAVEL_APP_URL || process.env.HOST}/integrations/cancel/shopify?shop=${shop}`;

    console.log('About to call API:', returnUrl);

    try {
        const response = await fetch(returnUrl, {
            method: 'GET',
        });
        console.log('API call response:', response.status, response.statusText);
    } catch (error) {
        console.error('Error calling ngrok URL:', error);
    }

    console.log('Redirecting to /app');
    return redirect("/app");
};