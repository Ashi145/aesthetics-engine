import { useState } from "react";
import { useStorage } from "@/hooks/use-storage";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Toaster } from "@/components/ui/sonner";
import { toast } from "sonner";
import { Plus, Trash2, CheckCircle2, Circle, Layout, Github } from "lucide-react";

interface Item {
  id: string;
  text: string;
  completed: boolean;
}

function App() {
  const [items, setItems] = useStorage<Item[]>("app-items", []);
  const [newItemText, setNewItemText] = useState("");

  const addItem = () => {
    if (!newItemText.trim()) {
      toast.error("Please enter some text");
      return;
    }
    const newItem: Item = {
      id: crypto.randomUUID(),
      text: newItemText.trim(),
      completed: false,
    };
    setItems([...items, newItem]);
    setNewItemText("");
    toast.success("Item added successfully!");
  };

  const toggleItem = (id: string) => {
    setItems(
      items.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const deleteItem = (id: string) => {
    setItems(items.filter((item) => item.id !== id));
    toast.info("Item deleted");
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      <Toaster position="top-center" />
      
      {/* Navigation */}
      <nav className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-primary p-2 rounded-lg">
              <Layout className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-bold text-xl tracking-tight">DalaPersist</span>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm">Docs</Button>
            <Button variant="outline" size="sm" className="gap-2">
              <Github className="w-4 h-4" />
              Github
            </Button>
          </div>
        </div>
      </nav>

      <main className="container mx-auto px-4 py-8 max-w-5xl">
        {/* Hero Section */}
        <section className="relative overflow-hidden rounded-3xl bg-white border shadow-sm mb-12">
          <div className="grid md:grid-cols-2 items-center">
            <div className="p-8 md:p-12 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                LocalStorage Persistence Enabled
              </div>
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
                Manage your tasks <br />
                <span className="text-primary">seamlessly.</span>
              </h1>
              <p className="text-slate-600 text-lg max-w-md">
                A simple, powerful, and persistent task manager built with React 19, Tailwind CSS, and zero backend dependencies.
              </p>
              <div className="flex gap-4">
                <Button size="lg" className="rounded-full px-8">Get Started</Button>
                <Button size="lg" variant="outline" className="rounded-full px-8">Learn More</Button>
              </div>
            </div>
            <div className="relative aspect-video md:aspect-auto md:h-full bg-slate-100 flex items-center justify-center p-8">
              <img 
                src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/bba2e051-c70f-4042-8a49-63b758cf5652/dashboard-illustration-787c0481-1780931375651.webp" 
                alt="Dashboard Illustration" 
                className="w-full h-auto object-contain drop-shadow-2xl rounded-xl"
              />
            </div>
          </div>
        </section>

        {/* Persistence Demo Section */}
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-5 space-y-6">
            <Card className="border-none shadow-md overflow-hidden">
              <CardHeader className="bg-slate-900 text-white">
                <CardTitle>Add New Item</CardTitle>
              </CardHeader>
              <CardContent className="pt-6 space-y-4">
                <div className="space-y-2">
                  <Input 
                    placeholder="What needs to be done?" 
                    value={newItemText}
                    onChange={(e) => setNewItemText(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && addItem()}
                    className="h-12 border-slate-200 focus:ring-primary"
                  />
                </div>
                <Button 
                  onClick={addItem} 
                  className="w-full h-12 gap-2 text-md font-semibold"
                >
                  <Plus className="w-5 h-5" />
                  Add to LocalStorage
                </Button>
                <p className="text-xs text-center text-slate-400">
                  Data is saved automatically to your browser's localStorage.
                </p>
              </CardContent>
            </Card>

            <div className="bg-primary/5 p-6 rounded-2xl border border-primary/10">
              <h3 className="font-bold mb-2 flex items-center gap-2">
                <Layout className="w-4 h-4 text-primary" />
                Browser Storage
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Try refreshing the page or opening this app in another tab. Your items will persist without any database connection.
              </p>
            </div>
          </div>

          <div className="md:col-span-7">
            <Card className="border-none shadow-md min-h-[400px]">
              <CardHeader className="border-b">
                <div className="flex items-center justify-between">
                  <CardTitle>Your Saved Items</CardTitle>
                  <div className="px-2 py-1 rounded-md bg-slate-100 text-xs font-mono font-bold text-slate-500">
                    {items.length} items
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                {items.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-20 text-slate-400 gap-4">
                    <div className="bg-slate-50 p-6 rounded-full">
                      <Plus className="w-12 h-12 opacity-20" />
                    </div>
                    <p>No items saved yet. Start by adding one!</p>
                  </div>
                ) : (
                  <ul className="divide-y">
                    {items.map((item) => (
                      <li 
                        key={item.id} 
                        className="group flex items-center justify-between p-4 hover:bg-slate-50 transition-colors"
                      >
                        <div className="flex items-center gap-3 flex-1">
                          <button 
                            onClick={() => toggleItem(item.id)}
                            className={`transition-colors ${item.completed ? 'text-primary' : 'text-slate-300 hover:text-slate-400'}`}
                          >
                            {item.completed ? (
                              <CheckCircle2 className="w-6 h-6" />
                            ) : (
                              <Circle className="w-6 h-6" />
                            )}
                          </button>
                          <span className={`text-md transition-all ${item.completed ? 'line-through text-slate-400 italic' : 'text-slate-700'}`}>
                            {item.text}
                          </span>
                        </div>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          onClick={() => deleteItem(item.id)}
                          className="opacity-0 group-hover:opacity-100 text-slate-400 hover:text-red-500 hover:bg-red-50 transition-all"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </li>
                    ))}
                  </ul>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <footer className="border-t py-12 mt-20 bg-white">
        <div className="container mx-auto px-4 text-center space-y-4">
          <div className="flex items-center justify-center gap-2">
            <Layout className="w-6 h-6 text-primary" />
            <span className="font-bold text-xl">DalaPersist</span>
          </div>
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} Dala Project. Built with love and zero servers.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
