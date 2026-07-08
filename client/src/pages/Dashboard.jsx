import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api';

function Dashboard() {
  const [loading, setLoading] = useState(false);
  const [boards, setBoards] = useState([]);
  const [newBoardTitle, setNewBoardTitle] = useState('');
  const [activeBoard, setActiveBoard] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    if (!localStorage.getItem('token')) {
      navigate('/login');
    } else {
      fetchBoards();
    }
  }, []);

  const fetchBoards = async () => {
    try {
      const res = await API.get('/boards');
      setBoards(res.data);
      if (res.data.length > 0 && !activeBoard) {
        selectBoard(res.data[0]);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const createBoard = async (e) => {
    e.preventDefault();
    if (!newBoardTitle.trim()) return;
    try {
      const res = await API.post('/boards', { title: newBoardTitle });
      setBoards([...boards, res.data]);
      setNewBoardTitle('');
      selectBoard(res.data);
    } catch (err) {
      console.error(err);
    }
  };

 const selectBoard = async (board) => {
  setActiveBoard(board);
  setLoading(true); 
  try {
    const res = await API.get(`/boards/${board._id}/tasks`);
    setTasks(res.data);
  } catch (err) {
    console.error(err);
  } finally {
    setLoading(false); 
  }
};

  const createTask = async (e) => {
    e.preventDefault();
    if (!newTaskTitle.trim() || !activeBoard) return;
    try {
      const res = await API.post(`/boards/${activeBoard._id}/tasks`, { title: newTaskTitle });
      setTasks([...tasks, res.data]);
      setNewTaskTitle('');
    } catch (err) {
      console.error(err);
    }
  };

  const updateTaskStatus = async (taskId, newStatus) => {
    try {
      const res = await API.put(`/boards/tasks/${taskId}`, { status: newStatus });
      setTasks(tasks.map(t => t._id === taskId ? res.data : t));
    } catch (err) {
      console.error(err);
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  const columns = {
    'To Do': tasks.filter(t => t.status === 'To Do'),
    'In Progress': tasks.filter(t => t.status === 'In Progress'),
    'Done': tasks.filter(t => t.status === 'Done')
  };

  return (
    <div className="flex h-screen bg-slate-50 text-slate-800">
      {/* SIDEBAR: Boards List */}
{/* Update your <aside> tag */}
<aside className="hidden md:flex w-64 bg-slate-900 text-white flex-col p-4 shrink-0">        <h1 className="text-xl font-bold mb-6 tracking-wide">TaskFlow</h1>
        <p className="text-xs text-slate-400 mb-2">WELCOME, {user?.name?.toUpperCase()}</p>
        
        <form onSubmit={createBoard} className="mb-6 flex gap-1">
          <input type="text" placeholder="New board..." value={newBoardTitle} onChange={(e) => setNewBoardTitle(e.target.value)} className="w-full bg-slate-800 text-sm p-2 rounded-lg outline-none focus:ring-1 focus:ring-indigo-500" />
          <button type="submit" className="bg-indigo-600 px-3 rounded-lg text-lg font-bold">+</button>
        </form>

        <div className="flex-1 space-y-1 overflow-y-auto">
          {boards.map(b => (
            <button key={b._id} onClick={() => selectBoard(b)} className={`w-full text-left text-sm p-2.5 rounded-lg transition-colors ${activeBoard?._id === b._id ? 'bg-indigo-600 font-semibold' : 'hover:bg-slate-800'}`}>
              📁 {b.title}
            </button>
          ))}
        </div>

        <button onClick={handleLogout} className="mt-auto text-left text-sm text-slate-400 hover:text-white p-2">
          Logout 🚪
        </button>
      </aside>

      {/* MAIN KANBAN BOARD */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="bg-white border-b border-slate-200 p-4 flex items-center justify-between">
          <h2 className="text-lg font-bold">{activeBoard ? activeBoard.title : 'Select or Create a Board'}</h2>
          {activeBoard && (
            <form onSubmit={createTask} className="flex gap-2">
              <input type="text" placeholder="Add a new task..." value={newTaskTitle} onChange={(e) => setNewTaskTitle(e.target.value)} className="border border-slate-200 rounded-lg text-sm px-3 py-1.5 outline-none focus:border-indigo-500 w-64" />
              <button type="submit" className="bg-indigo-600 text-white text-sm font-semibold px-4 py-1.5 rounded-lg hover:bg-indigo-500">Add Task</button>
            </form>
          )}
        </header>

        {/* Kanban Columns container */}
<div className="flex-1 p-4 md:p-6 flex gap-4 overflow-x-auto snap-x snap-mandatory items-start bg-slate-100">  {loading ? (
    <div className="flex-1 flex items-center justify-center h-64">
      <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-600"></div>
    </div>
  ) : !activeBoard ? (
    <div className="flex-1 flex flex-col items-center justify-center h-64 text-slate-400">
      <span className="text-4xl mb-2">📋</span>
      <p className="text-sm font-medium">Create or select a workspace board from the sidebar to get started.</p>
    </div>
  ) : (
    Object.entries(columns).map(([colName, colTasks]) => (
<div key={colName} className="w-[85vw] sm:w-80 shrink-0 snap-center bg-slate-200/60 rounded-xl p-4 flex flex-col max-h-full border border-slate-200">        <div className="flex justify-between items-center mb-3">
          <span className="font-semibold text-sm tracking-wide text-slate-600 uppercase">{colName}</span>
          <span className="bg-slate-300 text-xs px-2 py-0.5 rounded-full font-medium">{colTasks.length}</span>
        </div>

        <div className="space-y-3 overflow-y-auto flex-1 pr-1">
          {colTasks.length === 0 ? (
            <div className="text-center py-8 text-xs text-slate-400 italic bg-white/40 border border-dashed border-slate-200 rounded-lg">
              No tasks in this lane yet
            </div>
          ) : (
            colTasks.map(task => (
              <div key={task._id} className="bg-white p-4 rounded-lg shadow-sm border border-slate-100 group relative">
                <h4 className="font-medium text-sm mb-3 text-slate-700">{task.title}</h4>
                <div className="flex justify-end gap-1.5 opacity-80">
                  {colName !== 'To Do' && (
                    <button onClick={() => updateTaskStatus(task._id, colName === 'Done' ? 'In Progress' : 'To Do')} className="text-xs text-slate-500 bg-slate-100 hover:bg-slate-200 px-2 py-1 rounded transition-colors">
                      ◀ Back
                    </button>
                  )}
                  {colName !== 'Done' && (
                    <button onClick={() => updateTaskStatus(task._id, colName === 'To Do' ? 'In Progress' : 'Done')} className="text-xs text-white bg-indigo-600 hover:bg-indigo-500 px-2 py-1 rounded transition-colors">
                      Next ▶
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    ))
  )}
</div>
      </main>
    </div>
  );
}

export default Dashboard;