
🚀 ReactSync Demo – useChannel

This demo showcases how to use the useChannel hook from @bangcao2020/reactsync to synchronize state across multiple React components without props or context.

✨ Core Idea

useChannel allows components to share state through a channel name.

👉 Any components using the same channel will:

Automatically sync state in real-time
Work independently (no imports or coupling required)
📦 Installation
npm install @bangcao2020/reactsync
🧪 Demo Overview

This demo includes 3 independent channels:

Channel	Components	Initial Value
count	CustomComponent (2 instances)	100
xyz	ComponentXYZ (2 instances)	1000
abc	ComponentABC + Component123	10000
🧠 How It Works
1. Shared state via channel
const [count, setCount] = useChannel("count", 100);

👉 Any component using "count" will share the same state.

2. Important Rule ⚠️

The first mounted component determines the defaultValue of the channel

Example:

<CustomComponent channel="count" defaultValue={100} />
<CustomComponent channel="count" defaultValue={400} />

👉 Result:

Initial value = 100
400 is ignored
3. Real-time synchronization
setCount(count + 1);

👉 Updating the state in one component will instantly update all others using the same channel.

🎯 Components in This Demo
🔹 CustomComponent
Uses channel "count"
Two instances → synchronized together
🔹 ComponentXYZ
Uses channel "xyz"
Independent from "count"
🔹 ComponentABC & Component123
Both use channel "abc"
Completely decoupled but still synchronized
🔥 Key Highlights
❌ No props drilling
❌ No React Context
❌ No Redux boilerplate
✅ Simple shared state
✅ Decoupled components
✅ Channel-based global state
🖱️ Run the Demo
npm install
npm run dev

Then:

Click on any component
Observe real-time synchronization per channel
💡 Use Cases
Realtime UI synchronization
Shared state across independent components
Lightweight global state management
Rapid prototyping (alternative to Redux/Context)
⚠️ Notes
Mount order affects defaultValue
This is shared/global state, not local state
Not ideal for complex state logic requiring strict control
📸 Expected Behavior
Clicking CustomComponent → updates all "count" components
Clicking ComponentXYZ → updates only "xyz" components
Clicking ComponentABC → updates Component123 as well
📚 License

MIT