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
    const returnUrl = `https://9110f72128b0.ngrok-free.app/integrations/cancel/shopify?shop=${shop}`;
    
    // const returnUrl = `https://7d61ca2ac450.ngrok-free.app/integrations/cancel/shopify?shop=${shop}`;
    // const returnUrl = `https://e295-2001-f40-974-f05-ec44-3255-fb58-26dd.ngrok-free.app/integrations/cancel/shopify?shop=${shop}`;
    // const returnUrl = `https://9fc7-2001-f40-974-f05-7ddf-1b87-730c-689a.ngrok-free.app/integrations/cancel/shopify?shop=${shop}`;
    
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