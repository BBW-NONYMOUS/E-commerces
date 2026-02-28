import StatusBanner from '../../../components/common/StatusBanner.jsx';

function StorefrontStatusBanners({ hasFirebaseConfig, seedMessage, seedError, productsError }) {
  return (
    <>
      {!hasFirebaseConfig && (
        <StatusBanner tone="warning">
          Firebase is not configured yet. Add your `VITE_FIREBASE_*` values in `.env` to connect
          this storefront to Firestore.
        </StatusBanner>
      )}

      {seedMessage && <StatusBanner tone="success">{seedMessage}</StatusBanner>}
      {seedError && <StatusBanner tone="error">{seedError}</StatusBanner>}
      {hasFirebaseConfig && productsError && (
        <StatusBanner tone="error">{productsError.message}</StatusBanner>
      )}
    </>
  );
}

export default StorefrontStatusBanners;
