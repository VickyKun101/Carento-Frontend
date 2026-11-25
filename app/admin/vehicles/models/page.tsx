import ResourceManager, { type ResourceConfig } from "@/components/vehicle/resource-manager";

const config: ResourceConfig = {
  title: "Car models",
  subtitle: "Specific models under a make, for example Corolla or Civic",
  singular: "model",
  listPath: "/models",
  createPath: "/create/model",
  itemPath: "/model",
  fields: [
    { name: "name", label: "Name", type: "text", required: true, placeholder: "e.g. Corolla" },
    { name: "slug", label: "Slug", type: "text", placeholder: "Generated from the name" },
    { name: "makeId", label: "Make", type: "select", required: true, optionsFrom: "/make" },
    { name: "categoryId", label: "Category", type: "select", optionsFrom: "/categories" },
    { name: "description", label: "Description", type: "textarea" },
  ],
  columns: [
    { key: "name", label: "Name" },
    { key: "slug", label: "Slug" },
    { key: "makeId", label: "Make" },
    { key: "categoryId", label: "Category" },
  ],
};

export default function ModelsPage() {
  return <ResourceManager config={config} />;
}
