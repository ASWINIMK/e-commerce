import {
  Avatar,
  Badge,
  TableBody,
  TableCell,
  TableRow,
} from "@windmill/react-ui";
import dayjs from "dayjs";
import { useEffect, useState } from "react";

//internal import
// import useUtilsFunction from "@/hooks/useUtilsFunction";
import CheckBox from "../pages/checkBox";
import useToggleDrawer from "../hooks/useToggleDrawer";
import DeleteModal from "../pages/deleteModal";
import MainDrawer from "../pages/mainDrawer";
import EditDeleteButton from "../pages/editDeleteButton";
import TaskDrawer from "../pages/taskDrawer";

const TaskTable = ({ isCheck, offers, setIsCheck }) => {
  const [updatedOffers, setUpdatedOffers] = useState([]);
  const { title, serviceId, handleModalOpen, handleUpdate } = useToggleDrawer();
  const { currency, showDateFormat, globalSetting, showingTranslateValue } = useUtilsFunction();

  const handleClick = (e) => {
    const { id, checked } = e.target;
    setIsCheck([...isCheck, id]);
    if (!checked) {
      setIsCheck(isCheck.filter((item) => item !== id));
    }
  };

  useEffect(() => {
    const result = offers?.map((el) => {
      const newDate = new Date(el?.updatedAt).toLocaleString("en-US", {
        timeZone: globalSetting?.default_time_zone,
      });
      const newObj = { ...el, updatedDate: newDate };
      return newObj;
    });
    setUpdatedOffers(result);
  }, [offers, globalSetting?.default_time_zone]);

  return (
    <>
      {isCheck.length < 1 && <DeleteModal id={serviceId} title={title} />}
      {isCheck.length < 2 && (
        <MainDrawer>
          <TaskDrawer id={serviceId} />
        </MainDrawer>
      )}
      <TableBody>
        {updatedOffers?.map((offer, i) => (
          <TableRow key={i + 1}>
            <TableCell>
              <CheckBox
                type="checkbox"
                name={offer?.title?.en}
                id={offer._id}
                handleClick={handleClick}
                isChecked={isCheck?.includes(offer._id)}
              />
            </TableCell>
           
            <TableCell>
              <span className="text-sm">{offer.buy}</span>
            </TableCell>
            <TableCell>
              <span className="text-sm">{offer.get}</span>
            </TableCell>
    
            <TableCell className="text-center">
              <ShowHideButton id={offer._id} published={offer.published} />
            </TableCell>
            <TableCell>
              <span className="text-sm">
                {dayjs(offer.offerValidityTime).format("MMM D, YYYY")}
              </span>
            </TableCell>
           
            <TableCell className="align-middle">
              {dayjs().isAfter(dayjs(offer.offerValidityTime)) ? (
                <Badge type="danger">Expired</Badge>
              ) : (
                <Badge type="success">Active</Badge>
              )}
            </TableCell>
            <TableCell>
              <EditDeleteButton
                id={offer?._id}
                isCheck={isCheck}
                handleUpdate={handleUpdate}
                handleModalOpen={handleModalOpen}
                title={showingTranslateValue(offer?.title)}
              />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </>
  );
};

export default TaskTable;
