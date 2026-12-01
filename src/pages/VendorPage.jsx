import { useEffect, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router";
import { useVendor } from "../hooks/useVendor.js";
import { subscribeToMenuSearch } from "../services/vendors.js";
import MenuSearch from "../components/MenuSearch.jsx";
import MenuList from "../components/MenuList.jsx";
import { Loading, ErrorMessage } from "../components/Status.jsx";

function VendorPage() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const searchTerm = searchParams.get("q") || "";

  const { vendor, menu, loading, error } = useVendor(id);
  const [searchMenu, setSearchMenu] = useState(null);
  const [searchError, setSearchError] = useState("");

  useEffect(() => {
    if (!id) return;
    setSearchError("");

    const unsubscribe = subscribeToMenuSearch(
      id,
      searchTerm,
      (results) => setSearchMenu(results),
      (err) => setSearchError(err.message),
    );

    return () => unsubscribe();
  }, [id, searchTerm]);

  if (loading) return <Loading />;
  if (error)
    return (
      <ErrorMessage message={error} onRetry={() => window.location.reload()} />
    );
  if (!vendor)
    return (
      <p>
        Vendor not found. <Link to="/">Back to vendors</Link>
      </p>
    );

  const activeMenu = searchMenu ?? menu;

  // Each cart line must know its vendor, so orders can be split per vendor.
  const items = activeMenu.map((item) => ({
    ...item,
    vendorName: vendor.name,
    vendorOwnerUid: vendor.ownerUid ?? null,
  }));

  return (
    <section>
      <p>
        <Link to="/">← All vendors</Link>
      </p>
      <h2 className="section-title">{vendor.name}</h2>
      <p className="muted">
        {vendor.location} · {vendor.openHours}
      </p>
      <MenuSearch />
      {searchError && (
        <p className="field-error" role="alert">
          {searchError}
        </p>
      )}
      <MenuList items={items} />
    </section>
  );
}

export default VendorPage;
