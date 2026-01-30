import { redirect } from "@remix-run/node";
import { Form, useLoaderData } from "@remix-run/react";
import { login } from "../../shopify.server";
import styles from "./styles.module.css";

export const loader = async ({ request }) => {
  const url = new URL(request.url);

  if (url.searchParams.get("shop")) {
    throw redirect(`/app?${url.searchParams.toString()}`);
  }

  return { showForm: Boolean(login) };
};

export default function App() {
  const { showForm } = useLoaderData();

  return (
    <div className={styles.index}>
      <div className={styles.content}>
        <h1 className={styles.heading}>Jom eInvoice - Malaysia's Top e-Invoicing Solution</h1>
        <p className={styles.text}>
          LHDN-Compliant, Seamless Integration for SMEs & Enterprises.
        </p>
        {showForm && (
          <Form className={styles.form} method="post" action="/auth/login">
            <label className={styles.label}>
              <span>Shop domain</span>
              <input className={styles.input} type="text" name="shop" />
              <span>e.g: my-shop-domain.myshopify.com</span>
            </label>
            <button className={styles.button} type="submit">
              Log in
            </button>
          </Form>
        )}
        <ul className={styles.list}>
          <li>
            <strong>Seamless Integration</strong>. Connect your POS, ERP (SAP, Oracle, Microsoft Dynamics), or eCommerce platform (Shopify, WooCommerce).
          </li>
          <li>
            <strong>LHDN Compliance</strong>. Auto-TIN Verification and One-Click Submission to LHDN MyInvois.
          </li>
          <li>
            <strong>Comprehensive Management</strong>. Monitor and manage invoices from a real-time dashboard.
          </li>
        </ul>
      </div>
    </div>
  );
}
