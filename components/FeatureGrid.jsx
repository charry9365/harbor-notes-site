const features = [
  {
    title: "One calm inbox",
    body: "Course notes and meeting minutes land in the same notebook instead of five separate apps.",
  },
  {
    title: "Share a page, not a folder",
    body: "Send a read-only link to a single notebook page with one click.",
  },
  {
    title: "Works offline",
    body: "Drafts are kept locally and synced when you are back online.",
  },
];

export default function FeatureGrid() {
  return (
    <div className="grid" id="features">
      {features.map((f) => (
        <div className="card" key={f.title}>
          <h3>{f.title}</h3>
          <p>{f.body}</p>
        </div>
      ))}
    </div>
  );
}
