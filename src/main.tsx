import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'


import {useChannel} from "@bangcao2020/reactsync";


function App() {
      // first mounted component's variable value will be used to synchronize other components with the same channel name.
  return (
    <>
    <div>
   
      <CustomComponent channel={"count"} defaultValue={100}> E </CustomComponent>

     <CustomComponent channel={"count"} defaultValue={400}> E </CustomComponent>
     <ComponentXYZ channel={"xyz"} defaultValue={1000}> E </ComponentXYZ>
     <ComponentXYZ channel={"xyz"} defaultValue={2000}> F </ComponentXYZ>
      
     <ComponentABC>ABC </ComponentABC>
     <Component123>123 </Component123>
   </div>
     
    </>
  )
}


const CustomComponent = (props: any) => {
  const [count, setCount] = useChannel(props.channel, props.defaultValue);

  const onClick = () => {
    setCount(count + 1);
  };

  return (
    <div onClick={onClick}>
      Click Me {props.children} ({count})
    </div>
  );
};

const ComponentXYZ = (props: any) => {
  const [count, setCount] = useChannel(props.channel, props.defaultValue);

  return (
    <div onClick={() => {setCount(count + 1);}}>
      Click Me {props.children} ({count})
    </div>
  );
};

const ComponentABC = (props: any) => {
  const [count, setCount] = useChannel("abc", 10000);

  return (
    <div onClick={() => {setCount(count + 1);}}>
      Click Me {props.children} ({count})
    </div>
  );
};


const Component123 = (props: any) => {
  const [count, setCount] = useChannel("abc", 123);

  return (
    <div onClick={() => {setCount(count + 1);}}>
      Click Me {props.children} ({count})
    </div>
  );
};

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    
    <App></App>
      
  </StrictMode>,
)


