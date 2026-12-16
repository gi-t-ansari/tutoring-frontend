import dayjs from "dayjs";
import { MdOutlineEdit, MdDeleteOutline } from "react-icons/md";

const TaskList = ({
  setOpenEditTask,
  setOpenConfirmPopup,
  allTasks,
  setSelectedTask,
  setSelectedData,
}) => {
  return (
    <section className="w-full p-2">
      <table className="w-full">
        <thead>
          <tr>
            <th align="left" className="p-2 bg-[#5925fa] text-white">
              Sl. No.
            </th>
            <th align="left" className="p-2 bg-[#5925fa] text-white">
              Title
            </th>
            <th align="left" className="p-2 bg-[#5925fa] text-white">
              Priority
            </th>
            <th align="left" className="p-2 bg-[#5925fa] text-white">
              Created Date
            </th>
            <th align="left" className="p-2 bg-[#5925fa] text-white">
              Updated Date
            </th>
            <th align="left" className="p-2 bg-[#5925fa] text-white">
              Action
            </th>
          </tr>
        </thead>
        <tbody>
          {allTasks?.length ? (
            allTasks?.map((ele, ind) => (
              <tr key={ele?.id}>
                <td className=" p-2  text-gray-800">{ind + 1}</td>
                <td className=" p-2  text-gray-800">{ele?.title}</td>
                <td className=" p-2  text-gray-800">{ele?.priority}</td>
                <td className=" p-2  text-gray-800">
                  {dayjs(ele?.createdAt).format("DD-MM-YYYY, hh:mm A")}
                </td>
                <td className=" p-2  text-gray-800">
                  {dayjs(ele?.updatedAt).format("DD-MM-YYYY, hh:mm A")}
                </td>
                <td className=" p-2  text-gray-800 flex gap-2">
                  <button
                    className="w-8 h-8 flex justify-center items-center rounded-md cursor-pointer border border-gray-400"
                    onClick={() => {
                      setSelectedData(ele);
                      setOpenEditTask(true);
                    }}
                  >
                    <MdOutlineEdit />
                  </button>
                  <button
                    onClick={() => {
                      setSelectedTask(ele?.id);
                      setOpenConfirmPopup(true);
                    }}
                    className="w-8 h-8 flex justify-center items-center rounded-md cursor-pointer border border-gray-400"
                  >
                    <MdDeleteOutline />
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td align="center" colSpan={5}>
                No task found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </section>
  );
};

export default TaskList;
