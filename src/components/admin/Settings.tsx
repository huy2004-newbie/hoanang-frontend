import { Save } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Switch } from '../ui/switch';

export function Settings() {
  return (
    <div>
      <div className="mb-6">
        <h1>Settings</h1>
        <p className="text-muted-foreground">Manage your shop settings and preferences</p>
      </div>

      <Tabs defaultValue="general" className="space-y-6">
        <TabsList>
          <TabsTrigger value="general">General Info</TabsTrigger>
          <TabsTrigger value="payment">Payment Settings</TabsTrigger>
          <TabsTrigger value="delivery">Delivery Options</TabsTrigger>
          <TabsTrigger value="admins">Admin Accounts</TabsTrigger>
        </TabsList>

        <TabsContent value="general">
          <Card>
            <CardHeader>
              <CardTitle>General Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="shop-name">Shop Name</Label>
                  <Input id="shop-name" defaultValue="FlowerCorner" />
                </div>
                <div>
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input id="phone" defaultValue="1900 633 045" />
                </div>
              </div>
              <div>
                <Label htmlFor="email">Email Address</Label>
                <Input id="email" type="email" defaultValue="info@flowercorner.vn" />
              </div>
              <div>
                <Label htmlFor="address">Address</Label>
                <Textarea id="address" rows={2} defaultValue="123 Nguyễn Huệ, Q1, TP.HCM" />
              </div>
              <div>
                <Label htmlFor="description">Shop Description</Label>
                <Textarea id="description" rows={3} defaultValue="Chuyên cung cấp hoa tươi cao cấp, giao hàng miễn phí nội thành HCM & Hà Nội" />
              </div>
              <Button className="bg-primary hover:bg-primary/90 gap-2">
                <Save className="w-4 h-4" />
                Save Changes
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="payment">
          <Card>
            <CardHeader>
              <CardTitle>Payment Methods</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h4>Cash on Delivery (COD)</h4>
                  <p className="text-sm text-muted-foreground">Accept cash payments on delivery</p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="border-t pt-6">
                <h4 className="mb-4">Bank Transfer Information</h4>
                <div className="space-y-3">
                  <div>
                    <Label htmlFor="bank-name">Bank Name</Label>
                    <Input id="bank-name" placeholder="Vietcombank" />
                  </div>
                  <div>
                    <Label htmlFor="account-number">Account Number</Label>
                    <Input id="account-number" placeholder="1234567890" />
                  </div>
                  <div>
                    <Label htmlFor="account-name">Account Name</Label>
                    <Input id="account-name" placeholder="FLOWER CORNER" />
                  </div>
                </div>
              </div>

              <div className="border-t pt-6">
                <h4 className="mb-4">E-Wallet Integration</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span>Momo</span>
                    <Switch />
                  </div>
                  <div className="flex items-center justify-between">
                    <span>ZaloPay</span>
                    <Switch />
                  </div>
                </div>
              </div>

              <Button className="bg-primary hover:bg-primary/90 gap-2">
                <Save className="w-4 h-4" />
                Save Payment Settings
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="delivery">
          <Card>
            <CardHeader>
              <CardTitle>Delivery Options</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4>Free Shipping (HCM)</h4>
                  <p className="text-sm text-muted-foreground">Free delivery in Ho Chi Minh City</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <h4>Free Shipping (Hanoi)</h4>
                  <p className="text-sm text-muted-foreground">Free delivery in Hanoi</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="border-t pt-4 mt-4">
                <Label htmlFor="delivery-time">Standard Delivery Time</Label>
                <Input id="delivery-time" defaultValue="2-4 hours" />
              </div>
              <div>
                <Label htmlFor="min-order">Minimum Order Value</Label>
                <Input id="min-order" type="number" defaultValue="300000" />
              </div>
              <Button className="bg-primary hover:bg-primary/90 gap-2">
                <Save className="w-4 h-4" />
                Save Delivery Settings
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="admins">
          <Card>
            <CardHeader>
              <CardTitle>Admin Accounts</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <p>Admin</p>
                    <p className="text-sm text-muted-foreground">admin@flowercorner.vn</p>
                  </div>
                  <Button variant="outline" size="sm">Edit</Button>
                </div>
                <Button variant="outline" className="w-full">
                  + Add New Admin
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
