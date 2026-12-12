// NEXT_PUBLIC_EMBARGO defaults to "on" so the embargoed data module is pruned from public builds.
const old = [["/story", "/#story"], ["/mission", "/#mission"], ["/vehicle", "/engineering"], ["/sonar-lab", "/journey#calibration"], ["/data", "/field-tests#results"], ["/resources", "/coverage"], ["/road-ahead", "/whats-next"]];
/** @type {import("next").NextConfig} */
export default { reactStrictMode: true, env: { NEXT_PUBLIC_EMBARGO: process.env.NEXT_PUBLIC_EMBARGO ?? "on" }, async redirects() { return old.map(([source, destination]) => ({ source, destination, permanent: true })); } };
