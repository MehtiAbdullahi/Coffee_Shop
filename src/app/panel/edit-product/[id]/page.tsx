import Tabs from "../../_components/Tabs";
import ProductTabContent from "../../_components/ProductTabContent";
import { getProducts } from "@/services/products/products";

interface Props {
  params: Promise<{
    id: string;
  }>;
}
const tabsItem = ["General", "Thumbnail", "Description", "Preview"];

const EditProduct = async ({ params }: Props) => {
  const { id } = await params;

  const products = await getProducts();
  const currentProduct = products.find((p) => p.id === Number(id));

  return (
    <section className="container mx-auto max-w-[1800px] px-2 md:px-8 lg:px-12">
      <h1 className="text-2xl font-bold md:text-3xl">Edit Product</h1>
      <div className="">
        <div className="mt-12 mb-24 flex items-center">
          <Tabs tabsItem={tabsItem} defaultTab="General" />
        </div>
      </div>
      <div className="">
        <ProductTabContent product={currentProduct} />
      </div>
    </section>
  );
};

export default EditProduct;
