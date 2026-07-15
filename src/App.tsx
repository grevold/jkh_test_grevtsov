import { useState } from "react";
import { ControllersPanel } from "./components/ControllersPanel/ControllersPanel";
import { Grid } from "./components/Grid/Grid";
import { Layout } from "./components/Layout/Layout";
import { VIDEOS } from "./constants";


function App() {


  const [isPlayAll, setIsPlayAll] = useState(false)


  return (

    <Layout>
      <div>
        <h1>Foreman</h1>
        <ControllersPanel onChange={setIsPlayAll} isPlayAll={isPlayAll} />
        <div className="container">
          <Grid videosSrcs={VIDEOS} isPlayAll={isPlayAll}></Grid>
        </div>
      </div>
    </Layout>


  );
}

export default App;
