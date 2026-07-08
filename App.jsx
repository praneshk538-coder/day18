import React, { createContext, useContext, useState } from "react";

const AppContext = createContext();

const Profile = () => {
  const { user } = useContext(AppContext);

  return (
    <div>
      <h2>Task 1 - User Profile</h2>
      <p>Name : {user.name}</p>
      <p>Email : {user.email}</p>
      <p>Role : {user.role}</p>
      <hr />
    </div>
  );
};

const Products = () => {
  const { products } = useContext(AppContext);

  return (
    <div>
      <h2>Task 2 - Product Cards</h2>

      {products.map((item) => (
        <div key={item.id}>
          <h3>{item.title}</h3>
          <p>₹{item.price}</p>
        </div>
      ))}

      <hr />
    </div>
  );
};

const Header = () => {
  const { theme } = useContext(AppContext);

  return (
    <div
      style={{
        background: theme === "dark" ? "black" : "white",
        color: theme === "dark" ? "white" : "black",
        padding: "10px",
        marginBottom: "10px",
      }}
    >
      <h2>Header</h2>
    </div>
  );
};

const Sidebar = () => {
  const { theme } = useContext(AppContext);

  return (
    <div
      style={{
        background: theme === "dark" ? "black" : "white",
        color: theme === "dark" ? "white" : "black",
        padding: "10px",
        marginBottom: "10px",
      }}
    >
      <h2>Sidebar</h2>
    </div>
  );
};

const Card = () => {
  const { theme, setTheme } = useContext(AppContext);

  return (
    <div
      style={{
        background: theme === "dark" ? "black" : "white",
        color: theme === "dark" ? "white" : "black",
        padding: "10px",
      }}
    >
      <h2>Card</h2>

      <button
        onClick={() =>
          setTheme(theme === "dark" ? "light" : "dark")
        }
      >
        Change Theme
      </button>

      <hr />
    </div>
  );
};

const StudentTable = () => {
  const { students } = useContext(AppContext);

  return (
    <div>
      <h2>Task 4 - Student Table</h2>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Course</th>
          </tr>
        </thead>

        <tbody>
          {students.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.name}</td>
              <td>{item.course}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <hr />
    </div>
  );
};

const Navbar = () => {
  const { cart } = useContext(AppContext);

  const total = cart.reduce((sum, item) => sum + item.qty, 0);

  return <h2>Task 5 - Navbar : Cart ({total})</h2>;
};

const Cart = () => {
  const { cart } = useContext(AppContext);

  return (
    <div>
      <h2>Cart Page</h2>

      {cart.map((item) => (
        <p key={item.id}>
          {item.product} x {item.qty}
        </p>
      ))}

      <hr />
    </div>
  );
};

const Dashboard = () => {
  const { dashboard } = useContext(AppContext);

  return (
    <div>
      <h2>Bonus Dashboard</h2>

      <p>Students : {dashboard.totalStudents}</p>
      <p>Courses : {dashboard.totalCourses}</p>
      <p>Placements : {dashboard.totalPlacements}</p>
    </div>
  );
};

const App = () => {
  const [theme, setTheme] = useState("dark");

  const user = {
    name: "Sudhan",
    email: "sudhan@gmail.com",
    role: "Trainer",
  };

  const products = [
    {
      id: 1,
      title: "Laptop",
      price: 50000,
    },
    {
      id: 2,
      title: "Mobile",
      price: 20000,
    },
  ];

  const students = [
    {
      id: 1,
      name: "Sudhan",
      course: "MERN",
    },
    {
      id: 2,
      name: "Ravi",
      course: "React",
    },
  ];

  const cart = [
    {
      id: 1,
      product: "Laptop",
      qty: 2,
    },
    {
      id: 2,
      product: "Mouse",
      qty: 1,
    },
  ];

  const dashboard = {
    totalStudents: 250,
    totalCourses: 15,
    totalPlacements: 120,
  };

  return (
    <AppContext.Provider
      value={{
        user,
        products,
        theme,
        setTheme,
        students,
        cart,
        dashboard,
      }}
    >
      <div style={{ padding: "20px", fontFamily: "Arial" }}>
        <h1>React Context API Assignment</h1>

        <Navbar />
        <Header />
        <Sidebar />
        <Card />
        <Profile />
        <Products />
        <StudentTable />
        <Cart />
        <Dashboard />
      </div>
    </AppContext.Provider>
  );
};

export default App;