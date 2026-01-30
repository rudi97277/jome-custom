import { Button } from "@shopify/polaris";

export default function RedirectButton({ url }) {
    const handleRedirect = () => {
        window.top.location.href = url;
    };

    return (
        <Button primary onClick={handleRedirect}>
            Connect to JomeInvoice
        </Button>
    );
}
