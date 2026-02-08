import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { 
  LayoutDashboard, 
  Package, 
  Users, 
  User,
  Settings, 
  LogOut, 
  TrendingUp, 
  DollarSign, 
  ShoppingBag,
  Search,
  Plus,
  MoreHorizontal,
  Shirt,
  Tags,
  Truck,
  Eye,
  Bold,
  Italic,
  Underline,
  Link as LinkIcon,
  List,
  Heading,
  Quote,
  EyeOff,
  Store,
  CreditCard,
  Bell,
  Globe,
  Lock,
  Mail,
  Smartphone,
  MapPin,
  History,
  Ruler,
  Calendar
} from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

// Mock Data
const initialProducts = [
  { id: "PROD-001", name: "Oversized Cotton T-Shirt", category: "Men's Tops", price: "£45.00", stock: 120, status: "In Stock", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=100&q=80", mediaType: "image" },
  { id: "PROD-002", name: "Slim Fit Jeans", category: "Men's Bottoms", price: "£85.00", stock: 45, status: "In Stock", image: "https://images.unsplash.com/photo-1542272454315-4c01d7abdf4a?w=100&q=80", mediaType: "image" },
  { id: "PROD-003", name: "Floral Summer Dress", category: "Women", price: "£120.00", stock: 12, status: "Low Stock", image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=100&q=80", mediaType: "image" },
  { id: "PROD-004", name: "Classic Trench Coat", category: "Outerwear", price: "£299.00", stock: 0, status: "Out of Stock", image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=100&q=80", mediaType: "image" },
  { id: "PROD-005", name: "Leather Boots", category: "Accessories", price: "£150.00", stock: 25, status: "In Stock", image: "https://images.unsplash.com/photo-1621072118058-19e5bdbc2d17?w=100&q=80", mediaType: "image" },
];

const orders = [
  { id: "ORD-7752", customer: "Sarah Mitchell", date: "2024-02-14", total: "£345.00", status: "Delivered", items: 3 },
  { id: "ORD-7753", customer: "Michael Chen", date: "2024-02-14", total: "£89.50", status: "Processing", items: 1 },
  { id: "ORD-7754", customer: "Emma Thompson", date: "2024-02-13", total: "£1,299.00", status: "Shipped", items: 4 },
  { id: "ORD-7755", customer: "James Wilson", date: "2024-02-13", total: "£45.00", status: "Cancelled", items: 1 },
];

const customers = [
  { id: "CUST-001", name: "Alice Freeman", email: "alice@example.com", phone: "+44 7700 900077", address: "123 Oxford St, London", spent: "£1,200.00", orders: 12, lastOrder: "2024-02-10" },
  { id: "CUST-002", name: "Bob Smith", email: "bob@example.com", phone: "+44 7700 900123", address: "45 Baker St, London", spent: "£450.00", orders: 4, lastOrder: "2024-01-22" },
  { id: "CUST-003", name: "Charlie Davis", email: "charlie@example.com", phone: "+44 7700 900456", address: "88 Kings Road, Chelsea", spent: "£2,890.00", orders: 28, lastOrder: "2024-02-14" },
];

const Admin = () => {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [products, setProducts] = useState(initialProducts);
  const [editingProduct, setEditingProduct] = useState<any>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [isPaymentConfigOpen, setIsPaymentConfigOpen] = useState(false);
  const [isShippingConfigOpen, setIsShippingConfigOpen] = useState(false);
  const [isMediaUrlOpen, setIsMediaUrlOpen] = useState(false);
  const [mediaUrlInput, setMediaUrlInput] = useState("");
  const [selectedCustomer, setSelectedCustomer] = useState<any>(null);
  const [isCustomerViewOpen, setIsCustomerViewOpen] = useState(false);
  const descriptionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isDialogOpen && editingProduct && descriptionRef.current) {
       // Only update if significantly different to avoid cursor jumps, or just on mount/id-change
       // Comparing innerHTML is safe enough if we only sync on load. 
       // We'll rely on the "key" prop logic or explicit dependency on ID for full reset.
       // For now, simpler: Just set it if we open dialog or switch product ID.
       if (descriptionRef.current.innerHTML !== editingProduct.description) {
          descriptionRef.current.innerHTML = editingProduct.description || "";
       }
    }
  }, [editingProduct?.id, isDialogOpen]);

  const handleDeleteProduct = (id: string) => {
    setProducts(products.filter(p => p.id !== id));
  };

  const handleEditClick = (product: any) => {
    setEditingProduct({...product, additionalImages: product.additionalImages || []});
    setIsDialogOpen(true);
  };

  const handleAddProduct = () => {
    setEditingProduct({
      id: `PROD-${Math.floor(Math.random() * 1000)}`,
      name: "",
      category: "",
      price: "",
      comparePrice: "",
      costPrice: "",
      stock: 0,
      sku: `SKU-${Math.floor(Math.random() * 10000)}`,
      barcode: "",
      status: "In Stock",
      image: "",
      additionalImages: [],
      mediaType: 'image',
      description: "",
      tags: ""
    });
    setIsDialogOpen(true);
  };

  const handleDescriptionFormat = (format: string, e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }

    if (!descriptionRef.current || !editingProduct) return;
    descriptionRef.current.focus();

    switch (format) {
      case 'bold':
      case 'italic':
      case 'underline':
        document.execCommand(format, false);
        break;
      case 'link':
        const url = prompt("Enter URL:", "https://");
        if (url) document.execCommand('createLink', false, url);
        break;
      case 'list':
        document.execCommand('insertUnorderedList', false);
        break;
      case 'heading':
        document.execCommand('formatBlock', false, '<h3>');
        break;
      case 'quote':
        document.execCommand('formatBlock', false, '<blockquote>');
        break;
    }

    setEditingProduct({...editingProduct, description: descriptionRef.current.innerHTML});
  };

  const handleSaveProduct = () => {
    if (editingProduct) {
        if(products.find(p => p.id === editingProduct.id)) {
           // Edit existing
           setProducts(products.map(p => p.id === editingProduct.id ? editingProduct : p));
        } else {
           // Add new
           setProducts([editingProduct, ...products]);
        }
        setIsDialogOpen(false);
        setEditingProduct(null);
    }
  };

  const renderContent = () => {
    switch(activeTab) {
      case "products":
        return (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-3xl font-bold tracking-tight">Products</h2>
              <Button onClick={handleAddProduct}>
                <Plus className="mr-2 h-4 w-4" /> Add Product
              </Button>
            </div>
            
            <Card>
              <CardHeader>
                <CardTitle>Inventory Management</CardTitle>
                <CardDescription>Manage your store's products, prices, and stock levels.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-4 mb-6">
                     <div className="relative flex-1">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input type="search" placeholder="Search products..." className="pl-8 w-full md:w-[300px]" />
                     </div>
                     <Button variant="outline"><Tags className="mr-2 h-4 w-4" /> Filter</Button>
                </div>

                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[80px]">Image</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Price</TableHead>
                      <TableHead>Stock</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {products.map((product) => (
                      <TableRow key={product.id}>
                        <TableCell>
                           {(product.image.match(/\.(mkv|mp4|webm)$/i) || product.mediaType === 'video') ? (
                             <video src={product.image} className="h-10 w-10 rounded-md object-cover bg-black" muted autoPlay loop />
                           ) : (
                             <img src={product.image} alt={product.name} className="h-10 w-10 rounded-md object-cover" />
                           )}
                        </TableCell>
                        <TableCell className="font-medium">{product.name}</TableCell>
                        <TableCell>{product.category}</TableCell>
                        <TableCell>{product.price}</TableCell>
                        <TableCell>{product.stock}</TableCell>
                        <TableCell>
                           <Badge variant={product.status === "In Stock" ? "secondary" : product.status === "Low Stock" ? "outline" : "destructive"} className={product.status === "Low Stock" ? "text-yellow-600 border-yellow-200 bg-yellow-50" : ""}>
                              {product.status}
                           </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" className="h-8 w-8 p-0">
                                <span className="sr-only">Open menu</span>
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuLabel>Actions</DropdownMenuLabel>
                              <DropdownMenuItem onClick={() => handleEditClick(product)}>Edit Product</DropdownMenuItem>
                              <DropdownMenuItem>Update Stock</DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem className="text-red-600" onClick={() => handleDeleteProduct(product.id)}>Delete Product</DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogContent className="sm:max-w-[900px] h-[80vh] bg-gray-50/50 flex flex-col p-0 gap-0 overflow-hidden">
                <div className="px-6 py-4 border-b bg-white flex justify-between items-center sticky top-0 z-10">
                  <DialogTitle className="text-xl font-semibold text-gray-900">
                    {products.find(p => p.id === editingProduct?.id) ? 'Edit Product' : 'Add New Product'}
                  </DialogTitle>
                  <div className="flex gap-2">
                     <Button variant="outline" onClick={() => setIsDialogOpen(false)} size="sm">Cancel</Button>
                     <Button type="submit" onClick={handleSaveProduct} size="sm" className="bg-black hover:bg-gray-800">Save</Button>
                  </div>
                </div>

                {editingProduct && (
                  <div className="flex-1 overflow-y-auto p-6">
                    <Tabs defaultValue="general" className="w-full">
                      <TabsList className="grid w-full grid-cols-4 mb-6 sticky top-0 bg-gray-50/50 backdrop-blur-sm z-10 p-1">
                        <TabsTrigger value="general">Values</TabsTrigger>
                        <TabsTrigger value="media">Media</TabsTrigger>
                        <TabsTrigger value="pricing">Pricing</TabsTrigger>
                        <TabsTrigger value="inventory">Inventory</TabsTrigger>
                      </TabsList>

                      <TabsContent value="general" className="space-y-6">
                         <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                            <div className="lg:col-span-2 space-y-6">
                               <div className="bg-white p-6 rounded-lg border shadow-sm space-y-4">
                                  <div className="space-y-2">
                                     <Label htmlFor="name" className="text-sm font-semibold">Title</Label>
                                     <Input
                                        id="name"
                                        value={editingProduct.name}
                                        onChange={(e) => setEditingProduct({...editingProduct, name: e.target.value})}
                                        placeholder="e.g. Short Sleeve T-Shirt"
                                     />
                                  </div>
                                  <div className="space-y-2">
                                     <Label className="text-sm font-semibold">Description</Label>
                                     <div className="border rounded-md transition-all focus-within:ring-1 focus-within:ring-black">
                                       <div className="bg-gray-50 border-b px-2 py-2 flex flex-wrap gap-1 text-xs text-gray-600">
                                           <button type="button" onMouseDown={(e) => handleDescriptionFormat('bold', e)} className="p-1.5 hover:bg-gray-200 rounded transition" title="Bold">
                                               <Bold className="h-3.5 w-3.5" />
                                           </button>
                                           <button type="button" onMouseDown={(e) => handleDescriptionFormat('italic', e)} className="p-1.5 hover:bg-gray-200 rounded transition" title="Italic">
                                               <Italic className="h-3.5 w-3.5" />
                                           </button>
                                           <button type="button" onMouseDown={(e) => handleDescriptionFormat('underline', e)} className="p-1.5 hover:bg-gray-200 rounded transition" title="Underline">
                                               <Underline className="h-3.5 w-3.5" />
                                           </button>
                                           <div className="w-px h-4 bg-gray-300 mx-1 self-center"></div>
                                           <button type="button" onMouseDown={(e) => handleDescriptionFormat('heading', e)} className="p-1.5 hover:bg-gray-200 rounded transition" title="Heading">
                                               <Heading className="h-3.5 w-3.5" />
                                           </button>
                                           <button type="button" onMouseDown={(e) => handleDescriptionFormat('quote', e)} className="p-1.5 hover:bg-gray-200 rounded transition" title="Quote">
                                               <Quote className="h-3.5 w-3.5" />
                                           </button>
                                           <div className="w-px h-4 bg-gray-300 mx-1 self-center"></div>
                                           <button type="button" onMouseDown={(e) => handleDescriptionFormat('link', e)} className="p-1.5 hover:bg-gray-200 rounded transition" title="Link">
                                               <LinkIcon className="h-3.5 w-3.5" />
                                           </button>
                                           <button type="button" onMouseDown={(e) => handleDescriptionFormat('list', e)} className="p-1.5 hover:bg-gray-200 rounded transition" title="Bulleted List">
                                               <List className="h-3.5 w-3.5" />
                                           </button>
                                       </div>
                                       
                                       <div 
                                          ref={descriptionRef}
                                          contentEditable
                                          suppressContentEditableWarning
                                          className="w-full min-h-[160px] p-4 text-sm focus:outline-none bg-white max-h-[300px] overflow-y-auto prose prose-sm max-w-none empty:before:content-[attr(placeholder)] empty:before:text-gray-400"
                                          role="textbox"
                                          onInput={() => {
                                              if(editingProduct && descriptionRef.current) {
                                                  setEditingProduct({...editingProduct, description: descriptionRef.current.innerHTML});
                                              }
                                          }}
                                       />
                                     </div>
                                  </div>
                               </div>
                            </div>
                            <div className="space-y-6">
                               <div className="bg-white p-6 rounded-lg border shadow-sm space-y-4">
                                  <Label className="text-sm font-semibold">Product Status</Label>
                                  <select 
                                     className="w-full h-9 rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus:ring-1"
                                     value={editingProduct.status}
                                     onChange={(e) => setEditingProduct({...editingProduct, status: e.target.value})}
                                  >
                                      <option value="In Stock">Active</option>
                                      <option value="Draft">Draft</option>
                                  </select>
                               </div>
                               <div className="bg-white p-6 rounded-lg border shadow-sm space-y-4">
                                  <Label className="text-sm font-semibold">Organization</Label>
                                  <div className="space-y-2">
                                     <Label htmlFor="category" className="text-xs text-muted-foreground">Category</Label>
                                     <Input
                                        id="category"
                                        value={editingProduct.category}
                                        onChange={(e) => setEditingProduct({...editingProduct, category: e.target.value})}
                                     />
                                  </div>
                                  <div className="space-y-2">
                                     <Label htmlFor="tags" className="text-xs text-muted-foreground">Tags</Label>
                                     <Input
                                        id="tags"
                                        placeholder="Vintage, Cotton, Sale"
                                        value={editingProduct.tags || ""}
                                        onChange={(e) => setEditingProduct({...editingProduct, tags: e.target.value})}
                                     />
                                  </div>
                               </div>
                            </div>
                         </div>
                      </TabsContent>

                      <TabsContent value="media" className="space-y-6">
                         <div className="bg-white p-6 rounded-lg border shadow-sm">
                             <div className="flex justify-between items-center mb-4">
                                <Label className="text-base font-semibold">Media</Label>
                                <Button variant="outline" size="sm" onClick={() => setIsMediaUrlOpen(true)}>Add from URL</Button>
                             </div>
                             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div className="md:col-span-2 aspect-video rounded-lg border-2 border-dashed border-gray-200 bg-gray-50 flex flex-col items-center justify-center relative overflow-hidden group hover:border-blue-500 transition-all cursor-pointer">
                                  {editingProduct.image ? (
                                    (editingProduct.image.match(/\.(mkv|mp4|webm|avi|mov)$/i) || editingProduct.mediaType === 'video' || editingProduct.image.startsWith('blob:')) ? (
                                         /* Simple heuristic for video vs image, blob content type checked on upload */
                                        <video src={editingProduct.image} className="w-full h-full object-contain bg-black" controls />
                                    ) : (
                                        <img src={editingProduct.image} alt="Preview" className="w-full h-full object-contain p-2" />
                                    )
                                  ) : (
                                     <div className="text-center">
                                       <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-3">
                                          <Plus className="h-6 w-6" />
                                       </div>
                                       <span className="text-sm font-medium">Add Media</span>
                                       <span className="block text-xs text-muted-foreground mt-1">Accepts images & videos</span>
                                     </div>
                                  )}
                                  <Input 
                                      type="file" 
                                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                      accept="*/*"
                                      onChange={(e) => {
                                          if(e.target.files?.[0]) {
                                              const file = e.target.files[0];
                                              const isVideo = file.type.startsWith('video/');
                                              setEditingProduct({
                                                  ...editingProduct, 
                                                  image: URL.createObjectURL(file),
                                                  mediaType: isVideo ? 'video' : 'image'
                                              });
                                          }
                                      }}
                                  />
                                </div>
                                <div className="space-y-3">
                                   {[0, 1].map((index) => (
                                     <div key={index} className="aspect-square rounded-md border border-dashed border-gray-200 bg-gray-50 flex items-center justify-center relative overflow-hidden group hover:border-blue-500 transition-all">
                                        {editingProduct.additionalImages?.[index] ? (
                                            <>
                                                <img src={editingProduct.additionalImages[index]} className="w-full h-full object-cover" alt="Model shot" />
                                                <Button 
                                                    variant="destructive" size="icon" className="absolute top-1 right-1 h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
                                                    onClick={(e) => {
                                                        e.preventDefault();
                                                        const newImages = [...(editingProduct.additionalImages || [])];
                                                        newImages[index] = ""; 
                                                        // Filter out empty if you want to shift up, but forcing slots is fine for this UI
                                                        setEditingProduct({...editingProduct, additionalImages: newImages});
                                                    }}
                                                >
                                                    <LogOut className="h-3 w-3 rotate-180" /> {/* Using LogOut as X icon stand-in or just import X */}
                                                </Button>
                                            </>
                                        ) : (
                                            <>
                                                <span className="text-xs text-muted-foreground">+ Add {index === 0 ? "model shot" : "back view"}</span>
                                                <Input 
                                                    type="file" 
                                                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                                    accept="*/*"
                                                    onChange={(e) => {
                                                        if(e.target.files?.[0]) {
                                                            const file = e.target.files[0];
                                                            const newImages = [...(editingProduct.additionalImages || [])];
                                                            newImages[index] = URL.createObjectURL(file);
                                                            setEditingProduct({...editingProduct, additionalImages: newImages});
                                                        }
                                                    }}
                                                />
                                            </>
                                        )}
                                     </div>
                                   ))}
                                </div>
                             </div>
                         </div>
                      </TabsContent>

                      <TabsContent value="pricing" className="space-y-6">
                         <div className="bg-white p-6 rounded-lg border shadow-sm">
                            <Label className="text-base font-semibold mb-6 block">Pricing</Label>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                               <div className="space-y-2">
                                  <Label htmlFor="price">Price</Label>
                                  <div className="relative">
                                     <span className="absolute left-3 top-2.5 text-gray-500">£</span>
                                     <Input 
                                        id="price" 
                                        className="pl-7" 
                                        placeholder="0.00"
                                        value={editingProduct.price.replace('£', '')}
                                        onChange={(e) => setEditingProduct({...editingProduct, price: `£${e.target.value}`})} 
                                     />
                                  </div>
                               </div>
                               <div className="space-y-2">
                                  <Label htmlFor="compare">Compare at price</Label>
                                  <div className="relative">
                                     <span className="absolute left-3 top-2.5 text-gray-500">£</span>
                                     <Input 
                                        id="compare" 
                                        className="pl-7" 
                                        placeholder="0.00"
                                        value={editingProduct.comparePrice?.replace('£', '') || ""}
                                        onChange={(e) => setEditingProduct({...editingProduct, comparePrice: `£${e.target.value}`})} 
                                     />
                                  </div>
                               </div>
                            </div>
                            <div className="mt-6 pt-6 border-t flex items-center gap-4">
                               <div className="flex-1 space-y-2">
                                  <Label htmlFor="cost">Cost per item</Label>
                                  <div className="relative">
                                     <span className="absolute left-3 top-2.5 text-gray-500">£</span>
                                     <Input 
                                        id="cost" 
                                        className="pl-7" 
                                        placeholder="0.00" 
                                        value={editingProduct.costPrice?.replace('£', '') || ""}
                                        onChange={(e) => setEditingProduct({...editingProduct, costPrice: `£${e.target.value}`})}
                                     />
                                  </div>
                                  <p className="text-xs text-muted-foreground">Customers won't see this</p>
                               </div>
                               <div className="flex-1 space-y-2">
                                  <Label>Margin</Label>
                                  <div className="text-lg font-medium text-green-600">--%</div>
                               </div>
                               <div className="flex-1 space-y-2">
                                  <Label>Profit</Label>
                                  <div className="text-lg font-medium text-green-600">--</div>
                               </div>
                            </div>
                         </div>
                      </TabsContent>

                      <TabsContent value="inventory" className="space-y-6">
                          <div className="bg-white p-6 rounded-lg border shadow-sm space-y-6">
                             <Label className="text-base font-semibold block">Inventory</Label>
                             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                   <Label htmlFor="sku">SKU (Stock Keeping Unit)</Label>
                                   <Input 
                                      id="sku" 
                                      value={editingProduct.sku || ""} 
                                      onChange={(e) => setEditingProduct({...editingProduct, sku: e.target.value})}
                                   />
                                </div>
                                <div className="space-y-2">
                                   <Label htmlFor="barcode">Barcode (ISBN, UPC, GTIN, etc.)</Label>
                                   <Input 
                                      id="barcode"
                                      value={editingProduct.barcode || ""}
                                      onChange={(e) => setEditingProduct({...editingProduct, barcode: e.target.value})}
                                   />
                                </div>
                             </div>
                             
                             <div className="space-y-4 pt-4 border-t">
                                <div className="flex items-center space-x-2">
                                    <input type="checkbox" id="track" className="rounded border-gray-300" defaultChecked />
                                    <Label htmlFor="track">Track quantity</Label>
                                </div>
                                <div className="space-y-2">
                                   <Label htmlFor="quantity">Quantity</Label>
                                   <Input 
                                      id="quantity" 
                                      type="number" 
                                      className="w-[150px]"
                                      value={editingProduct.stock}
                                      onChange={(e) => setEditingProduct({...editingProduct, stock: parseInt(e.target.value)})} 
                                   />
                                </div>
                             </div>
                          </div>
                      </TabsContent>
                    </Tabs>
                  </div>
                )}
              </DialogContent>
            </Dialog>
          </div>
        );
      
      case "orders":
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold tracking-tight">Orders</h2>
             <Card>
               <CardHeader>
                  <CardTitle>Recent Orders</CardTitle>
                  <CardDescription>View and manage customer orders.</CardDescription>
               </CardHeader>
               <CardContent>
                  <Table>
                     <TableHeader>
                        <TableRow>
                           <TableHead>Order ID</TableHead>
                           <TableHead>Customer</TableHead>
                           <TableHead>Date</TableHead>
                           <TableHead>Items</TableHead>
                           <TableHead>Total</TableHead>
                           <TableHead>Status</TableHead>
                           <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                     </TableHeader>
                     <TableBody>
                        {orders.map((order) => (
                           <TableRow key={order.id}>
                              <TableCell className="font-medium">{order.id}</TableCell>
                              <TableCell>{order.customer}</TableCell>
                              <TableCell>{order.date}</TableCell>
                              <TableCell>{order.items}</TableCell>
                              <TableCell>{order.total}</TableCell>
                              <TableCell>
                                 <Badge variant="outline" className={
                                    order.status === 'Delivered' ? 'bg-green-50 text-green-700 border-green-200' :
                                    order.status === 'Processing' ? 'bg-yellow-50 text-yellow-700 border-yellow-200' :
                                    order.status === 'Cancelled' ? 'bg-red-50 text-red-700 border-red-200' :
                                    'bg-blue-50 text-blue-700 border-blue-200'
                                 }>{order.status}</Badge>
                              </TableCell>
                              <TableCell className="text-right">
                                 <Button variant="ghost" size="sm">View</Button>
                              </TableCell>
                           </TableRow>
                        ))}
                     </TableBody>
                  </Table>
               </CardContent>
            </Card>
          </div>
        );

      case "customers":
        return (
          <div className="space-y-6">
             <h2 className="text-3xl font-bold tracking-tight">Customers</h2>
             <Card>
               <CardHeader>
                  <CardTitle>Customer Database</CardTitle>
                  <CardDescription>View customer details and history.</CardDescription>
               </CardHeader>
               <CardContent>
                  <Table>
                     <TableHeader>
                        <TableRow>
                           <TableHead>Name</TableHead>
                           <TableHead>Contact</TableHead>
                           <TableHead>Address</TableHead>
                           <TableHead>Total Spent</TableHead>
                           <TableHead>Orders</TableHead>
                           <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                     </TableHeader>
                     <TableBody>
                        {customers.map((cust) => (
                           <TableRow key={cust.id}>
                              <TableCell className="flex items-center gap-3">
                                 <Avatar className="h-8 w-8">
                                    <AvatarFallback>{cust.name.split(' ').map(n=>n[0]).join('')}</AvatarFallback>
                                 </Avatar>
                                 <div className="font-medium">{cust.name}</div>
                              </TableCell>
                              <TableCell>
                                <div className="flex flex-col">
                                  <span className="text-sm">{cust.email}</span>
                                  <span className="text-xs text-muted-foreground">{cust.phone}</span>
                                </div>
                              </TableCell>
                              <TableCell className="max-w-[200px] truncate" title={cust.address}>{cust.address}</TableCell>
                              <TableCell>{cust.spent}</TableCell>
                              <TableCell>{cust.orders}</TableCell>
                              <TableCell className="text-right">
                                <Button 
                                  variant="outline" 
                                  size="sm"
                                  onClick={() => {
                                      setSelectedCustomer(cust);
                                      setIsCustomerViewOpen(true);
                                  }}
                                >
                                  <Eye className="mr-2 h-4 w-4" /> View
                                </Button>
                              </TableCell>
                           </TableRow>
                        ))}
                     </TableBody>
                  </Table>
               </CardContent>
             </Card>

            <Dialog open={isCustomerViewOpen} onOpenChange={setIsCustomerViewOpen}>
                <DialogContent className="sm:max-w-[800px] bg-gray-50/50 p-0 overflow-hidden shadow-2xl">
                    <div className="bg-gradient-to-r from-gray-900 to-black text-white px-8 py-8 relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-4 opacity-10">
                            <Users className="h-32 w-32" />
                        </div>
                        <div className="relative z-10 flex items-start gap-6">
                            <Avatar className="h-20 w-20 border-4 border-white/20 shadow-xl">
                               <AvatarFallback className="text-3xl bg-white text-black font-bold">{selectedCustomer?.name?.split(' ').map((n:any)=>n[0]).join('')}</AvatarFallback>
                            </Avatar>
                            <div className="flex-1 space-y-2">
                               <div className="flex items-center gap-3">
                                   <DialogTitle className="text-2xl font-bold tracking-tight text-white">{selectedCustomer?.name}</DialogTitle>
                                   <Badge className="bg-yellow-500/20 text-yellow-200 border-yellow-500/30 hover:bg-yellow-500/30 font-normal tracking-wide uppercase text-[10px]">Gold Member</Badge>
                               </div>
                               <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-sm text-gray-400 font-light">
                                   <span className="flex items-center gap-2"><Mail className="h-3.5 w-3.5" /> {selectedCustomer?.email}</span>
                                   <span className="flex items-center gap-2"><Smartphone className="h-3.5 w-3.5" /> {selectedCustomer?.phone}</span>
                                   <span className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5" /> {selectedCustomer?.address}</span>
                               </div>
                            </div>
                            <div className="flex flex-col gap-2">
                                 <Button variant="secondary" size="sm" className="w-32 shadow-lg bg-white text-black hover:bg-gray-100 font-medium">Edit Profile</Button> 
                                 <Button variant="destructive" size="sm" className="w-32 shadow-lg bg-red-500/10 hover:bg-red-500/20 text-red-200 border border-red-500/20">Ban User</Button>
                            </div>
                        </div>
                    </div>
                    
                    <div className="p-8 overflow-y-auto max-h-[70vh] space-y-8">
                        {/* Key Metrics */}
                        <div className="grid grid-cols-4 gap-4">
                            <Card className="bg-white shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                                <CardContent className="p-5 flex flex-col justify-center">
                                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Lifetime Value</span>
                                    <span className="text-2xl font-bold text-gray-900 tracking-tight">{selectedCustomer?.spent}</span>
                                </CardContent>
                            </Card>
                            <Card className="bg-white shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                                <CardContent className="p-5 flex flex-col justify-center">
                                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Total Orders</span>
                                    <span className="text-2xl font-bold text-gray-900 tracking-tight">{selectedCustomer?.orders}</span>
                                </CardContent>
                            </Card>
                             <Card className="bg-white shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                                <CardContent className="p-5 flex flex-col justify-center">
                                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Avg. Order</span>
                                    <span className="text-2xl font-bold text-gray-900 tracking-tight">£135.00</span>
                                </CardContent>
                            </Card>
                            <Card className="bg-white shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                                <CardContent className="p-5 flex flex-col justify-center">
                                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Last Active</span>
                                    <span className="text-lg font-medium text-gray-900 tracking-tight">{selectedCustomer?.lastOrder}</span>
                                </CardContent>
                            </Card>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div className="md:col-span-2 space-y-6">
                                {/* Recent Order History - Timeline Style */}
                                <div>
                                     <h4 className="font-bold text-sm flex items-center gap-2 text-gray-900 mb-4 tracking-wide uppercase">
                                        <History className="h-4 w-4" /> Activity History
                                     </h4>
                                     <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                                         <Table>
                                             <TableHeader className="bg-gray-50/50">
                                                 <TableRow className="hover:bg-transparent">
                                                     <TableHead className="w-[120px] font-semibold text-xs text-gray-500 uppercase">Order ID</TableHead>
                                                     <TableHead className="font-semibold text-xs text-gray-500 uppercase">Date</TableHead>
                                                     <TableHead className="font-semibold text-xs text-gray-500 uppercase">Details</TableHead>
                                                     <TableHead className="font-semibold text-xs text-gray-500 uppercase text-right">Amount</TableHead>
                                                     <TableHead className="font-semibold text-xs text-gray-500 uppercase text-right">Status</TableHead>
                                                 </TableRow>
                                             </TableHeader>
                                             <TableBody>
                                                 {[1, 2, 3].map((_, i) => (
                                                     <TableRow key={i} className="hover:bg-gray-50 transition-colors cursor-pointer">
                                                         <TableCell className="font-medium font-mono text-gray-900">#ORD-992{i}</TableCell>
                                                         <TableCell className="text-gray-500 text-xs">Feb 12, 2024</TableCell>
                                                         <TableCell className="text-gray-600 text-xs">
                                                            <div className="flex items-center gap-2">
                                                                <div className="h-6 w-6 rounded bg-gray-100 border"></div>
                                                                <span className="truncate max-w-[150px]">Oversized Cotton T-Shirt (+1 more)</span>
                                                            </div>
                                                         </TableCell>
                                                         <TableCell className="text-right font-medium">£245.00</TableCell>
                                                         <TableCell className="text-right">
                                                            <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200 font-normal">Delivered</Badge>
                                                         </TableCell>
                                                     </TableRow>
                                                 ))}
                                             </TableBody>
                                         </Table>
                                     </div>
                                </div>
                            </div>
                            
                            <div className="space-y-6">
                                <div>
                                    <h4 className="font-bold text-sm flex items-center gap-2 text-gray-900 mb-4 tracking-wide uppercase">
                                        <TrendingUp className="h-4 w-4" /> Customer DNA
                                    </h4>
                                    <Card className="bg-white border-gray-100 shadow-sm">
                                        <CardContent className="p-5 space-y-6">
                                            <div className="space-y-3">
                                                <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest block">Preferences</span>
                                                <div className="flex flex-wrap gap-2">
                                                    <Badge variant="secondary" className="bg-gray-100 text-gray-700 hover:bg-gray-200">Menswear</Badge>
                                                    <Badge variant="secondary" className="bg-gray-100 text-gray-700 hover:bg-gray-200">Streetwear</Badge>
                                                    <Badge variant="secondary" className="bg-gray-100 text-gray-700 hover:bg-gray-200">Accessories</Badge>
                                                </div>
                                            </div>
                                            <Separator />
                                            <div className="space-y-3">
                                                <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest block">Sizes</span>
                                                <div className="grid grid-cols-2 gap-4">
                                                    <div>
                                                        <span className="text-xs text-gray-500 block mb-1">Tops</span>
                                                        <span className="font-bold text-sm border px-2 py-1 rounded inline-block bg-gray-50">Large</span>
                                                    </div>
                                                    <div>
                                                        <span className="text-xs text-gray-500 block mb-1">Shoes</span>
                                                        <span className="font-bold text-sm border px-2 py-1 rounded inline-block bg-gray-50">US 10.5</span>
                                                    </div>
                                                </div>
                                            </div>
                                            <Separator />
                                            <div className="space-y-3">
                                                <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest block">Notes</span>
                                                <p className="text-xs text-gray-600 bg-yellow-50 p-3 rounded leading-relaxed border border-yellow-100">
                                                    Customer prefers discrete packaging. Often returns items if size varies slightly from standard fit.
                                                </p>
                                                <Button variant="link" size="sm" className="h-auto p-0 text-xs text-gray-400 decoration-dotted">Add Note</Button>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </div>
                            </div>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>
          </div>
        );

      case "settings":
        return (
          <div className="space-y-8 max-w-5xl">
            <h2 className="text-3xl font-bold tracking-tight">Store Settings</h2>
            
            <Tabs defaultValue="general" className="w-full">
              <TabsList className="mb-6">
                <TabsTrigger value="general">General</TabsTrigger>
                <TabsTrigger value="payment">Payment & Shipping</TabsTrigger>
                <TabsTrigger value="notifications">Notifications</TabsTrigger>
              </TabsList>

              <TabsContent value="general" className="space-y-6">
                 <Card>
                    <CardHeader>
                       <CardTitle className="text-lg flex items-center gap-2">
                          <Store className="h-5 w-5" /> Store Details
                       </CardTitle>
                       <CardDescription>Manage your store's basic information.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                       <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                             <Label>Store Name</Label>
                             <Input defaultValue="FLANNELS Store" />
                          </div>
                          <div className="space-y-2">
                             <Label>Support Email</Label>
                             <Input defaultValue="support@flannels.com" />
                          </div>
                          <div className="space-y-2">
                             <Label>Phone Number</Label>
                             <Input defaultValue="+44 20 1234 5678" />
                          </div>
                          <div className="space-y-2">
                             <Label>Currency</Label>
                             <Select defaultValue="gbp">
                                <SelectTrigger>
                                   <SelectValue placeholder="Select currency" />
                                </SelectTrigger>
                                <SelectContent>
                                   <SelectItem value="gbp">GBP (£)</SelectItem>
                                   <SelectItem value="usd">USD ($)</SelectItem>
                                   <SelectItem value="eur">EUR (€)</SelectItem>
                                </SelectContent>
                             </Select>
                          </div>
                       </div>
                    </CardContent>
                 </Card>

                 <Card>
                    <CardHeader>
                       <CardTitle className="text-lg flex items-center gap-2">
                          <Globe className="h-5 w-5" /> Localization
                       </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                       <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                             <Label>Automatic Tax Calculation</Label>
                             <span className="text-sm text-muted-foreground block">Calculate taxes based on customer location.</span>
                          </div>
                          <Switch defaultChecked />
                       </div>
                       <Separator />
                       <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                             <Label>International Shipping</Label>
                             <span className="text-sm text-muted-foreground block">Enable shipping to countries outside your home region.</span>
                          </div>
                          <Switch defaultChecked />
                       </div>
                    </CardContent>
                 </Card>
              </TabsContent>

              <TabsContent value="payment" className="space-y-6">
                 <Card>
                    <CardHeader>
                       <CardTitle className="text-lg flex items-center gap-2">
                          <CreditCard className="h-5 w-5" /> Payment Providers
                       </CardTitle>
                       <CardDescription>Configure how your customers pay at checkout.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                       <div className="flex items-center justify-between p-4 border rounded-lg">
                          <div className="flex items-center gap-4">
                             <div className="h-10 w-16 bg-blue-600 rounded flex items-center justify-center text-white font-bold italic">VISA</div>
                             <div>
                                <h4 className="font-semibold">Stripe / Credit Cards</h4>
                                <p className="text-sm text-muted-foreground">Accept Visa, Mastercard, Amex</p>
                             </div>
                          </div>
                          <Button variant="outline" onClick={() => setIsPaymentConfigOpen(true)}>Configure</Button>
                       </div>
                       
                       <div className="flex items-center justify-between p-4 border rounded-lg">
                          <div className="flex items-center gap-4">
                             <div className="h-10 w-16 bg-[#003087] rounded flex items-center justify-center text-white font-bold italic">PayPal</div>
                             <div>
                                <h4 className="font-semibold">PayPal Express</h4>
                                <p className="text-sm text-muted-foreground">Fast checkout with PayPal</p>
                             </div>
                          </div>
                          <Switch defaultChecked />
                       </div>
                    </CardContent>
                 </Card>
                 
                  <Card>
                    <CardHeader>
                       <CardTitle className="text-lg flex items-center gap-2">
                          <Truck className="h-5 w-5" /> Shipping Zones
                       </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="p-4 bg-gray-50 rounded-md flex justify-between items-center">
                            <div>
                                <h4 className="font-medium">Domestic (UK)</h4>
                                <p className="text-xs text-muted-foreground">Standard: £4.99 | Express: £9.99</p>
                            </div>
                            <Button variant="ghost" size="sm" onClick={() => setIsShippingConfigOpen(true)}>Edit</Button>
                        </div>
                        <div className="p-4 bg-gray-50 rounded-md flex justify-between items-center">
                            <div>
                                <h4 className="font-medium">Europe</h4>
                                <p className="text-xs text-muted-foreground">Standard: £14.99</p>
                            </div>
                            <Button variant="ghost" size="sm" onClick={() => setIsShippingConfigOpen(true)}>Edit</Button>
                        </div>
                    </CardContent>
                 </Card>

                 {/* Configuration Dialogs */}
                 <Dialog open={isPaymentConfigOpen} onOpenChange={setIsPaymentConfigOpen}>
                    <DialogContent className="sm:max-w-[500px]">
                        <DialogHeader>
                            <DialogTitle>Configure Stripe Payments</DialogTitle>
                            <DialogDescription>
                                Enter your API keys to accept credit card payments securely.
                            </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4 py-4">
                            <div className="space-y-2">
                                <Label>Publishable Key</Label>
                                <Input placeholder="pk_live_..." type="password" />
                            </div>
                            <div className="space-y-2">
                                <Label>Secret Key</Label>
                                <Input placeholder="sk_live_..." type="password" />
                            </div>
                            <div className="flex items-center justify-between pt-2">
                                <div className="space-y-0.5">
                                    <Label>Enable 3D Secure</Label>
                                    <span className="text-xs text-muted-foreground block">Require 2FA for large transactions</span>
                                </div>
                                <Switch defaultChecked />
                            </div>
                            <div className="flex items-center justify-between">
                                <div className="space-y-0.5">
                                    <Label>Test Mode</Label>
                                    <span className="text-xs text-muted-foreground block">Use test keys for development</span>
                                </div>
                                <Switch />
                            </div>
                        </div>
                        <DialogFooter>
                            <Button variant="outline" onClick={() => setIsPaymentConfigOpen(false)}>Cancel</Button>
                            <Button onClick={() => setIsPaymentConfigOpen(false)}>Save Changes</Button>
                        </DialogFooter>
                    </DialogContent>
                 </Dialog>

                 <Dialog open={isShippingConfigOpen} onOpenChange={setIsShippingConfigOpen}>
                    <DialogContent className="sm:max-w-[500px]">
                        <DialogHeader>
                            <DialogTitle>Edit Shipping Zone</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-4 py-4">
                            <div className="space-y-2">
                                <Label>Zone Name</Label>
                                <Input defaultValue="Domestic (UK)" />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label>Standard Rate (£)</Label>
                                    <Input defaultValue="4.99" />
                                </div>
                                <div className="space-y-2">
                                    <Label>Condition</Label>
                                    <Select defaultValue="none">
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select condition" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="none">No Condition</SelectItem>
                                            <SelectItem value="price">Based on Price</SelectItem>
                                            <SelectItem value="weight">Based on Weight</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>
                            
                            <Separator />
                            
                            <div className="space-y-2">
                                <Label className="block mb-2">Express Delivery</Label>
                                <div className="flex items-center gap-4 border p-3 rounded-md">
                                    <div className="flex-1 space-y-1">
                                        <div className="flex items-center gap-2">
                                            <Input defaultValue="Express" className="h-8" />
                                            <Input defaultValue="9.99" className="h-8 w-24" />
                                        </div>
                                    </div>
                                    <Button variant="ghost" size="icon" className="h-8 w-8 text-red-500"><LogOut className="h-4 w-4 rotate-180" /></Button>
                                </div>
                                <Button variant="outline" size="sm" className="w-full mt-2"><Plus className="h-3 w-3 mr-2" /> Add Rate</Button>
                            </div>
                        </div>
                        <DialogFooter>
                            <Button variant="outline" onClick={() => setIsShippingConfigOpen(false)}>Cancel</Button>
                            <Button onClick={() => setIsShippingConfigOpen(false)}>Save Zone</Button>
                        </DialogFooter>
                    </DialogContent>
                 </Dialog>

                 <Dialog open={isMediaUrlOpen} onOpenChange={setIsMediaUrlOpen}>
                    <DialogContent className="sm:max-w-[500px]">
                        <DialogHeader>
                            <DialogTitle>Add Media from URL</DialogTitle>
                            <DialogDescription>Paste a direct link to an image or video.</DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4 py-4">
                           <div className="space-y-2">
                               <Label>Media URL</Label>
                               <Input 
                                   placeholder="https://example.com/image.jpg" 
                                   value={mediaUrlInput}
                                   onChange={(e) => setMediaUrlInput(e.target.value)}
                               />
                           </div>
                        </div>
                        <DialogFooter>
                            <Button variant="outline" onClick={() => setIsMediaUrlOpen(false)}>Cancel</Button>
                            <Button onClick={() => {
                                if(mediaUrlInput && editingProduct) {
                                    // If main image is default/empty, set main. Else add to additional.
                                    // For simplicity, just set main for now as per most CMS flows, or checking if default unsplash
                                    if(!editingProduct.image || editingProduct.image.includes('unsplash')) {
                                        setEditingProduct({...editingProduct, image: mediaUrlInput});
                                    } else {
                                        // Find first empty slot in additional
                                        const newImages = [...(editingProduct.additionalImages || ["", ""])];
                                        if(!newImages[0]) newImages[0] = mediaUrlInput;
                                        else if(!newImages[1]) newImages[1] = mediaUrlInput;
                                        else newImages.push(mediaUrlInput); // Dynamic if needed
                                        
                                        setEditingProduct({...editingProduct, additionalImages: newImages});
                                    }
                                    setMediaUrlInput("");
                                    setIsMediaUrlOpen(false);
                                }
                            }}>Import Media</Button>
                        </DialogFooter>
                    </DialogContent>
                 </Dialog>
              </TabsContent>

              <TabsContent value="notifications" className="space-y-6">
                 <Card>
                    <CardHeader>
                       <CardTitle className="text-lg flex items-center gap-2">
                          <Bell className="h-5 w-5" /> Email Notifications
                       </CardTitle>
                       <CardDescription>Choose what emails you and your customers receive.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-5">
                       <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                             <Label>Order Confirmation</Label>
                             <span className="text-sm text-muted-foreground block">Sent automatically when a customer places an order.</span>
                          </div>
                          <Switch defaultChecked disabled />
                       </div>
                       <Separator />
                       <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                             <Label>Order Shipped</Label>
                             <span className="text-sm text-muted-foreground block">Sent when you mark an order as fulfilled.</span>
                          </div>
                          <Switch defaultChecked />
                       </div>
                       <Separator />
                       <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                             <Label>Low Stock Alerts</Label>
                             <span className="text-sm text-muted-foreground block">Notify me when products drop below 5 items.</span>
                          </div>
                          <Switch defaultChecked />
                       </div>
                       <Separator />
                       <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                             <Label>Marketing Emails</Label>
                             <span className="text-sm text-muted-foreground block">Receive tips and updates from the platform.</span>
                          </div>
                          <Switch />
                       </div>
                    </CardContent>
                 </Card>
              </TabsContent>
            </Tabs>
          </div>
        );

      default: // Dashboard
        return (
          <div className="space-y-8">
             <h2 className="text-3xl font-bold tracking-tight">Dashboard Overview</h2>
             
             {/* Stats Grid */}
             <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
               <Card>
                 <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                   <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                   <DollarSign className="h-4 w-4 text-muted-foreground" />
                 </CardHeader>
                 <CardContent>
                   <div className="text-2xl font-bold">£45,231.89</div>
                   <p className="text-xs text-muted-foreground">+20.1% from last month</p>
                 </CardContent>
               </Card>
               <Card>
                 <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                   <CardTitle className="text-sm font-medium">Orders</CardTitle>
                   <ShoppingBag className="h-4 w-4 text-muted-foreground" />
                 </CardHeader>
                 <CardContent>
                   <div className="text-2xl font-bold">+573</div>
                   <p className="text-xs text-muted-foreground">+180 since last hour</p>
                 </CardContent>
               </Card>
               <Card>
                 <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                   <CardTitle className="text-sm font-medium">Active Products</CardTitle>
                   <Shirt className="h-4 w-4 text-muted-foreground" />
                 </CardHeader>
                 <CardContent>
                   <div className="text-2xl font-bold">2,345</div>
                   <p className="text-xs text-muted-foreground">+12 new added today</p>
                 </CardContent>
               </Card>
               <Card>
                 <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                   <CardTitle className="text-sm font-medium">Pending Shipments</CardTitle>
                   <Truck className="h-4 w-4 text-muted-foreground" />
                 </CardHeader>
                 <CardContent>
                   <div className="text-2xl font-bold">45</div>
                   <p className="text-xs text-muted-foreground text-red-500">Needs attention</p>
                 </CardContent>
               </Card>
             </div>

             {/* Recent Orders Overview */}
             <div className="grid grid-cols-1 lg:grid-cols-7 gap-6">
                <Card className="col-span-4">
                  <CardHeader>
                    <CardTitle>Recent Sales</CardTitle>
                    <CardDescription>You made 265 sales this month.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-8">
                      {orders.slice(0, 3).map((order) => (
                        <div key={order.id} className="flex items-center">
                          <Avatar className="h-9 w-9">
                            <AvatarFallback>{order.customer[0]}</AvatarFallback>
                          </Avatar>
                          <div className="ml-4 space-y-1">
                            <p className="text-sm font-medium leading-none">{order.customer}</p>
                            <p className="text-sm text-muted-foreground">{order.id}</p>
                          </div>
                          <div className="ml-auto font-medium">{order.total}</div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="col-span-3">
                   <CardHeader>
                      <CardTitle>Top Selling Categories</CardTitle>
                   </CardHeader>
                   <CardContent>
                      <div className="space-y-4">
                         <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                               <div className="w-2 h-2 rounded-full bg-black"></div>
                               <span className="text-sm font-medium">Men's Apparel</span>
                            </div>
                            <span className="text-sm text-muted-foreground">45%</span>
                         </div>
                         <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                               <div className="w-2 h-2 rounded-full bg-zinc-500"></div>
                               <span className="text-sm font-medium">Women's Apparel</span>
                            </div>
                            <span className="text-sm text-muted-foreground">30%</span>
                         </div>
                         <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                               <div className="w-2 h-2 rounded-full bg-zinc-300"></div>
                               <span className="text-sm font-medium">Accessories</span>
                            </div>
                            <span className="text-sm text-muted-foreground">25%</span>
                         </div>
                      </div>
                   </CardContent>
                </Card>
             </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-black text-white hidden md:flex flex-col">
        <div className="p-6 border-b border-gray-800">
          <Link to="/" className="text-2xl font-bold tracking-wider">
            FLANNELS
          </Link>
          <span className="text-xs text-gray-400 block mt-1">Admin Panel</span>
        </div>
        
        <nav className="flex-1 py-6 px-4 space-y-2">
          <Button 
            variant={activeTab === "dashboard" ? "secondary" : "ghost"} 
            className={`w-full justify-start ${activeTab === "dashboard" ? "bg-white text-black" : "text-gray-400 hover:text-white hover:bg-white/10"}`}
            onClick={() => setActiveTab("dashboard")}
          >
            <LayoutDashboard className="mr-2 h-4 w-4" />
            Dashboard
          </Button>
          <Button 
            variant={activeTab === "orders" ? "secondary" : "ghost"}
            className={`w-full justify-start ${activeTab === "orders" ? "bg-white text-black" : "text-gray-400 hover:text-white hover:bg-white/10"}`}
            onClick={() => setActiveTab("orders")}
          >
            <ShoppingBag className="mr-2 h-4 w-4" />
            Orders
          </Button>
          <Button 
            variant={activeTab === "products" ? "secondary" : "ghost"}
            className={`w-full justify-start ${activeTab === "products" ? "bg-white text-black" : "text-gray-400 hover:text-white hover:bg-white/10"}`}
            onClick={() => setActiveTab("products")}
          >
            <Package className="mr-2 h-4 w-4" />
            Products
          </Button>
          <Button 
            variant={activeTab === "customers" ? "secondary" : "ghost"}
            className={`w-full justify-start ${activeTab === "customers" ? "bg-white text-black" : "text-gray-400 hover:text-white hover:bg-white/10"}`}
            onClick={() => setActiveTab("customers")}
          >
            <Users className="mr-2 h-4 w-4" />
            Customers
          </Button>
          <Button 
            variant={activeTab === "settings" ? "secondary" : "ghost"}
            className={`w-full justify-start ${activeTab === "settings" ? "bg-white text-black" : "text-gray-400 hover:text-white hover:bg-white/10"}`}
            onClick={() => setActiveTab("settings")}
          >
            <Settings className="mr-2 h-4 w-4" />
            Settings
          </Button>
        </nav>

        <div className="p-4 border-t border-gray-800">
          <Link to="/">
            <Button variant="ghost" className="w-full justify-start text-red-400 hover:text-red-300 hover:bg-red-900/20">
              <LogOut className="mr-2 h-4 w-4" />
              Exit to Store
            </Button>
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="max-w-7xl mx-auto">
          <header className="flex justify-between items-center mb-8">
            <h1 className="text-sm font-medium text-gray-500 uppercase tracking-wider">Store Administration</h1>
            <div className="flex items-center gap-4">
               <Avatar>
                  <AvatarImage src="https://github.com/shadcn.png" />
                  <AvatarFallback>AD</AvatarFallback>
               </Avatar>
               <div className="text-sm">
                  <p className="font-medium text-gray-900">Admin User</p>
                  <p className="text-gray-500 text-xs">admin@flannels.com</p>
               </div>
            </div>
          </header>

          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default Admin;
