import { useEffect, useState } from "react";
import Header from "./components/Header";
import SearchSection from "./components/SearchSection";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import ConfirmationPopup from "./components/ConfirmationPopup";
import { deleteTask, getAllTasks } from "./api/api";

function App() {
  const [openAddTask, setOpenAddTask] = useState(false);
  const [openEditTask, setOpenEditTask] = useState(false);
  const [openConfirmPopup, setOpenConfirmPopup] = useState(false);
  const [selectedTask, setSelectedTask] = useState("");
  const [selectedData, setSelectedData] = useState(null);
  const [allTasks, setAllTasks] = useState([]);

  useEffect(() => {
    getAllTasks(setAllTasks);
  }, []);

  return (
    <main className="w-screen h-screen bg-[#f8fafd] px-3 py-2">
      <Header setOpenAddTask={setOpenAddTask} />
      <SearchSection />
      <TaskList
        setOpenEditTask={setOpenEditTask}
        setOpenConfirmPopup={setOpenConfirmPopup}
        allTasks={allTasks}
        setSelectedTask={setSelectedTask}
        setSelectedData={setSelectedData}
      />
      <TaskForm
        open={openAddTask}
        setOpen={setOpenAddTask}
        title={"Add Task"}
        setAllTasks={setAllTasks}
      />
      <TaskForm
        open={openEditTask}
        setOpen={setOpenEditTask}
        title={"Edit Task"}
        setAllTasks={setAllTasks}
        selectedData={selectedData}
        setSelectedData={setSelectedData}
      />
      <ConfirmationPopup
        isOpen={openConfirmPopup}
        onCancel={() => setOpenConfirmPopup(false)}
        onConfirm={() => {
          deleteTask(selectedTask, setAllTasks);
          setOpenConfirmPopup(false);
        }}
      />
    </main>
  );
}

export default App;
