import { Input } from "@windmill/react-ui";
import Simplebar from "simplebar-react"
import Select from "react-select";

//internal import
import Title from "./title";
import Error from "./error";
import InputArea from "./inputArea";
import LabelArea from "./labelArea"
import DrawerButton from "./drawerButton";
import useTaskSubmit from "../hooks/useTaskSubmit"
import ParentCategory from "./parentCategory";

const TaskDrawer = ({ id }) => {
  const {
    register,
    handleSubmit,
    onSubmit,
    errors,
    setImageUrl,
    imageUrl,
    published,
    setPublished,
    currency,
    // discountType,
    // setDiscountType,
    isSubmitting,
    handleSelectLanguage,
    setDefaultCategory,
    selectedCategory,
    setSelectedCategory,
    language,
    resetRefTwo,
    defaultCategory,
  } = useTaskSubmit(id);

  return (
    <>
      <div className="w-full relative  p-6 border-b border-gray-100 bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 ">
        {id ? (
          <Title
            register={register}
            handleSelectLanguage={handleSelectLanguage}
            title={t("UpdateOffer")}
            description={t("UpdateOfferDescription")}
          />
        ) : (
          <Title
            register={register}
            handleSelectLanguage={handleSelectLanguage}
            title={t("AddOffer")}
            description={t("AddOfferDescription")}
          />
        )}
      </div>

      <Simplebar className="w-full md:w-7/12 lg:w-8/12 xl:w-8/12 relative dark:bg-gray-700 dark:text-gray-200">
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="px-6 pt-28 flex-grow scrollbar-hide w-full max-h-full pb-40">
            <div className="grid grid-cols-6 gap-3 md:gap-5 xl:gap-6 lg:gap-6 mb-6">
              <LabelArea label={t("Buy")} />
              <div className="col-span-8 sm:col-span-4">
                <InputArea
                  register={register}
                  label="Buy"
                  name="buy"
                  type="text"
                  placeholder={t("Buy2")}
                />
                <Error errorName={errors.buy} />
              </div>
            </div>

            <div className="grid grid-cols-6 gap-3 md:gap-5 xl:gap-6 lg:gap-6 mb-6">
              <LabelArea label={t("Get")} />
              <div className="col-span-8 sm:col-span-4">
                <InputArea
                  register={register}
                  label="Get"
                  name="get"
                  type="text"
                  placeholder={t("Get1")}
                />
                <Error errorName={errors.get} />
              </div>
            </div>

            <div className="grid grid-cols-6 gap-3 md:gap-5 xl:gap-6 lg:gap-6 mb-6">
              <LabelArea label={t("OfferValidityTime")} />
              <div className="col-span-8 sm:col-span-4">
                <Input
                  {...register(`offerValidityTime`, {
                    required: "Offer validity time is required",
                  })}
                  label="Coupon Validation End Time"
                  name="offerValidityTime"
                  type="datetime-local"
                  placeholder={t("offerValidityTime")}
                />

                <Error errorName={errors.offerValidityTime} />
              </div>
            </div>

            <div className="grid grid-cols-6 gap-3 md:gap-5 xl:gap-6 lg:gap-6 mb-6">
              <LabelArea label={t("Category")} />
              <div className="col-span-8 sm:col-span-4">
                <ParentCategory
                  lang={language}
                  selectedCategory={selectedCategory}
                  setSelectedCategory={setSelectedCategory}
                  setDefaultCategory={setDefaultCategory}
                />
              </div>
            </div>

            <div className="grid grid-cols-6 gap-3 md:gap-5 xl:gap-6 lg:gap-6 mb-6">
              <LabelArea label={t("DefaultCategory")} />
              <div className="col-span-8 sm:col-span-4">
                <Select
                  displayValue="name"
                  isObject={true}
                  singleSelect={true}
                  ref={resetRefTwo}
                  hidePlaceholder={true}
                  onKeyPressFn={function noRefCheck() {}}
                  onRemove={function noRefCheck() {}}
                  onSearch={function noRefCheck() {}}
                  onSelect={(v) => setDefaultCategory(v)}
                  selectedValues={defaultCategory}
                  options={selectedCategory}
                  placeholder={"Default Category"}
                ></Select>
              </div>
            </div>

            <div className="grid grid-cols-6 gap-3 md:gap-5 xl:gap-6 lg:gap-6 mb-6">
              <LabelArea label={t("Published")} />
              <div className="col-span-8 sm:col-span-4">
                <Error errorName={errors.productType} />
              </div>
            </div>
          </div>

          <DrawerButton id={id} title="Offer" isSubmitting={isSubmitting} />
        </form>
      </Simplebar>
    </>
  );
};

export default TaskDrawer;
