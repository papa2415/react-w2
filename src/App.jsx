import { useState } from "react";
import axios from "axios";

// API 設定
const API_BASE = import.meta.env.VITE_API_BASE;
const API_PATH = import.meta.env.VITE_API_PATH;

function App() {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });
  const [isAuth, setIsAuth] = useState(false);
  const [product, setProduct] = useState([]);
  const [myClick, setMyClick] = useState(null);
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((data) => ({
      ...data,
      [name]: value,
    }));
  };
  const checkLogin = async () => {
    try {
      //取得cookie
      const token = document.cookie
        .split("; ")
        .find((row) => row.startsWith("hexToken="))
        ?.split("=")[1];
      //設定headers
      axios.defaults.headers.common["Authorization"] = token;
      const response = await axios.post(`${API_BASE}/api/user/check`);
      console.log(response.data);
    } catch (error) {
      console.log(error.response.data.message);
    }
  };

  // 更新產品
  // const updateProduct = async () => {
  //   try {
  //     //取得cookie
  //     const token = document.cookie
  //       .split("; ")
  //       .find((row) => row.startsWith("hexToken="))
  //       ?.split("=")[1];
  //     //設定headers
  //     axios.defaults.headers.common["Authorization"] = token;
  //     const id = "-OiWjBcaSPf-XlQJIZYD";
  //     // const data = {
  //     //   data: {
  //     //     category: "大型觀葉",
  //     //     content: "熱帶感滿分的大葉觀葉，打造居家森林系主視覺。",
  //     //     description: "適合放在客廳或玄關的散射光位置，葉片裂紋越成熟越明顯；土乾再澆、避免積水。",
  //     //     imageUrl: "https://images.unsplash.com/photo-1741620979764-54cf622e3d84?fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000",
  //     //     imagesUrl: ["https://images.unsplash.com/photo-1748092278708-3a3b77f8d52b?fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000", "https://images.unsplash.com/photo-1605449670493-ca1d812d0488?q=80&w=1336&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", "https://images.unsplash.com/photo-1668584054035-f5ba7d426401?fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000", "https://images.unsplash.com/photo-1675341239245-aaf512a72d04?fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000", "https://images.unsplash.com/photo-1643057824234-6cd1a515403a?fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000"],
  //     //     is_enabled: 1,
  //     //     origin_price: 1680,
  //     //     price: 1290,
  //     //     title: "龜背芋｜Monstera Deliciosa",
  //     //     unit: "盆",
  //     //   },
  //     // };
  //     const response = await axios.delete(`${API_BASE}/api/${API_PATH}/admin/product/${id}`);
  //     console.log(response.data);
  //   } catch (error) {
  //     console.log(error.response.data.message);
  //   }
  // };

  // 刪除產品
  // const deleteProduct = async () => {
  //   try {
  //     //取得cookie
  //     const token = document.cookie
  //       .split("; ")
  //       .find((row) => row.startsWith("hexToken="))
  //       ?.split("=")[1];
  //     //設定headers
  //     axios.defaults.headers.common["Authorization"] = token;
  //     const id = "-OiWjBcaSPf-XlQJIZYD";
  //     const response = await axios.delete(`${API_BASE}/api/${API_PATH}/admin/product/${id}`);
  //     console.log(response.data);
  //   } catch (error) {
  //     console.log(error.response.data.message);
  //   }
  // };

  const getProducts = async () => {
    try {
      const response = await axios.get(`${API_BASE}/api/${API_PATH}/admin/products`);
      setProduct(response.data.products);
    } catch (error) {
      console.log(error.response.data.message);
    }
  };

  //   useEffect(() => {
  //   checkLogin();
  // }, []);
  //a05tuggjj2@gmail.com
  //a05tuggjj2@gmail.com

  const onSubmit = async (e) => {
    try {
      e.preventDefault();
      const response = await axios.post(`${API_BASE}/admin/signin`, formData);
      const { token, expired } = response.data;
      document.cookie = `hexToken=${token};expires=${new Date(expired)};`;
      axios.defaults.headers.common["Authorization"] = token;
      setIsAuth(true);
      getProducts();
    } catch (error) {
      console.log(error.response.data.message);
    }
  };

  return (
    <>
      {!isAuth ? (
        <div className="container p-4">
          <form onSubmit={(e) => onSubmit(e)}>
            <div className="mb-3">
              <label htmlFor="userName" className="form-label">
                帳號
              </label>
              <input type="email" name="username" className="form-control" id="userName" aria-describedby="userName" placeholder="email" value={formData.username} onChange={(e) => handleInputChange(e)} />
            </div>
            <div className="mb-3">
              <label htmlFor="password" className="form-label">
                密碼
              </label>
              <input type="password" name="password" className="form-control" id="password" placeholder="password" value={formData.password} onChange={(e) => handleInputChange(e)} />
            </div>
            <button type="submit" className="btn btn-primary">
              登入
            </button>
          </form>
        </div>
      ) : (
        <>
          <div className="container">
            <h1 className="h1">已登入</h1>
            <button className="btn btn-danger mb-5" type="button" onClick={() => checkLogin()}>
              確認是否登入
            </button>
            {/* <button className="btn btn-danger mb-5" type="button" onClick={() => updateProduct()}>
              修改內容
            </button> */}
            <div className="row p-3 g-5">
              <div className="col-6">
                <h2 className="h2">產品列表</h2>
                <table className="table">
                  <thead>
                    <tr className="table-primary">
                      <th scope="col">產品名稱</th>
                      <th scope="col">原價</th>
                      <th scope="col">售價</th>
                      <th scope="col">是否啟用</th>
                      <th scope="col">查看細節</th>
                    </tr>
                  </thead>
                  <tbody>
                    {product.map((item) => (
                      <tr key={item.id}>
                        <td className="fw-bold">{item.category}</td>
                        <td>{item.origin_price}</td>
                        <td>{item.price}</td>
                        <td>{item.is_enabled ? "啟用" : "未啟用"}</td>
                        <td>
                          <button type="button" className="btn btn-primary" onClick={() => setMyClick(item)}>
                            查看
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="col-6">
                <h2 className="h2">產品明細</h2>
                {myClick ? (
                  <div className="card">
                    <img src={myClick.imageUrl} className="card-img-top object-fit-cover" alt="圖片" style={{ height: "500px" }} />
                    <div className="card-body">
                      <h5 className="card-title">
                        產品名稱: {myClick.title} <span className="badge text-bg-secondary align-top">{myClick.category}</span>{" "}
                      </h5>
                      <p className="card-text">商品描述: {myClick.description}</p>
                      <p className="card-text">商品內容: {myClick.content}</p>
                      <p className="card-text">
                        價格: <span className="text-decoration-line-through text-secondary">{myClick.origin_price}</span> <span>{myClick.price}</span> 元
                      </p>
                      <div className="d-flex">
                        {myClick.imagesUrl.map((item) => {
                          return <img src={item} alt="圖片" className="d-block object-fit-cover" style={{ width: "200px", minWidth: 0 }} />;
                        })}
                      </div>
                    </div>
                  </div>
                ) : (
                  <p>請選擇產品</p>
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}

export default App;
