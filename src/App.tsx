import './App.css'


export default function App() {

  return (
    <>
      <h1>Supabase x React js</h1>

      <form>

        <input
          type="text"
          placeholder='Title Here'
          required
        />
        <textarea
          name=''
          id=''
          placeholder='Description Here'
          required
        />

        <button>Add Task</button>

      </form>

      {/* use useState and ReadTask function to display the tasks */}

      <ul>
        <li>
          <div>

            <h3>Title</h3>
            <p>Description</p>
            <textarea
              placeholder='Edit description'
            />
            <button>Update Task</button>
            <button>Delete Task</button>

          </div>
        </li>
      </ul>
    </>
  )
}

