import Tabs from "../_components/Tabs";
import ProductTabContent from "../_components/ProductTabContent";

const tabsItem = ["General", "Thumbnail", "Description", "Preview"];

const AddProduct = () => {
  return (
    <section className="container mx-auto max-w-[1800px] px-2 md:px-8 lg:px-12">
      <h1 className="text-2xl font-bold md:text-3xl">Add Product</h1>
      <div className="">
        <div className="mt-12 mb-24 flex items-center">
          <Tabs tabsItem={tabsItem} defaultTab="General" />
        </div>
      </div>
      <div className="">
        <ProductTabContent />
      </div>
    </section>
  );
};

export default AddProduct;
