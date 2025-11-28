import dayjs from "dayjs";
import { useContext, useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";

//internal import
import { SidebarContext } from "@/context/SidebarContext";
import { notifyError, notifySuccess } from "@/utils/toast";
import TaskServices from "../services/taskServices";

const useTasksubmit = (id) => {
  const { isDrawerOpen, closeDrawer, setIsUpdate, lang } = useContext(SidebarContext);
  const resetRefTwo = useRef("");
  const [imageUrl, setImageUrl] = useState("");
  const [language, setLanguage] = useState(lang);
  const [resData, setResData] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState([]);
  const [defaultCategory, setDefaultCategory] = useState([]);

  const {
    register,
    handleSubmit,
    setValue,
    clearErrors,
    formState: { errors },
  } = useForm();

  console.log(errors,"errors");
  const onSubmit = async (data) => {
    // console.log("onSubmit triggered with data:", data);
    try {
      setIsSubmitting(true);

      const offerData = {
        offerValidityTime: new Date(data.offerValidityTime).toISOString(),
        buy: data.buy,
        get: data.get,
        published: published === true || published === "true",
        categories: selectedCategory.map((item) => item._id),
        category: defaultCategory[0]._id,
      };
      
      // console.log("Final offer data before sending:", offerData);

      if (id) {
        const res = await OfferServices.updateOffer(id, offerData);
        // console.log("Offer updated successfully:", res);
        setIsUpdate(true);
        setIsSubmitting(false);
        notifySuccess(res.message);
        closeDrawer();
      } else {
        // console.log("Adding new offer Data:", offerData);
        const res = await OfferServices.addOffer(offerData);
        // console.log("Offer added successfully:", res);
        setIsUpdate(true);
        setIsSubmitting(false);
        notifySuccess(res.message);
        closeDrawer();
      }
    } catch (err) {
       console.error(" Offer API error:", err?.response?.data || err);
      notifyError(err?.response?.data?.message || err?.message);
      setIsSubmitting(false);
      closeDrawer();
    }
  };

  const handleSelectLanguage = (lang) => {
    setLanguage(lang);
    if (Object.keys(resData).length > 0) {
      setValue("title", resData.title[lang ? lang : "en"]);
    }
  };

  useEffect(() => {
    if (!isDrawerOpen) {
      setResData({});
      setValue("buy");
      setValue("get");
      setValue("offerValidityTime");
      setPublished(false);
      clearErrors("buy");
      clearErrors("get");
      clearErrors("offerValidityTime");
      resetRefTwo?.current?.resetSelectedValues();
      setDefaultCategory([]);
      setSelectedCategory([]);
      return;
    }

    if (id) {
    (async () => { 
      try {
        const res = await OfferServices.getOfferById(id);
        const offer = res;
        // console.log('res offer', res);
        if (offer) {
          // console.log("Response from getOfferById:", offer);
          setResData(offer);
          setValue("buy", offer.buy);
          setValue("get", offer.get);
          setValue("offerValidityTime", dayjs(offer.offerValidityTime).format("YYYY-MM-DD HH:mm"));
          setPublished(offer.published === true);
          setDefaultCategory([res?.category]);
          await res?.categories.map((category) => {
            category.name = showingTranslateValue(category?.name, lang);

            return category;
          });
          res.category.name = showingTranslateValue(
            res?.category?.name,
            lang
          );
          console.log("Response from getOfferById:", offer);
          setSelectedCategory(res.categories);
          setDefaultCategory([res?.category]);
        }
      } catch (err) {
        notifyError(err?.response?.data?.message || err?.message);
      }
    })();
  }

  }, [id, setValue, isDrawerOpen, clearErrors]);

  return {
    register,
    handleSubmit,
    onSubmit,
    errors,
    setImageUrl,
    imageUrl,
    published,
    setPublished,
    currency,
    isSubmitting,
    handleSelectLanguage,
    setSelectedCategory,
    selectedCategory,
    language,
    resetRefTwo,
    setDefaultCategory,
    defaultCategory
  };
};

export default useTasksubmit;
