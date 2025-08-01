import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import BackButton from "@/components/BackButton";
import { Shield } from "lucide-react";

export default function DigitalPoliceTest() {
  return (
    <div className="min-h-screen p-4 space-y-4" style={{ background: 'linear-gradient(135deg, #a8e6cf 0%, #dcedc8 100%)' }}>
      <BackButton to="/children/learn" />
      
      <Card className="text-center p-6">
        <CardHeader>
          <Shield className="w-16 h-16 mx-auto text-blue-600 mb-4" />
          <CardTitle className="text-2xl">لعبة الشرطي الرقمي - اختبار</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-lg mb-4">إذا كنت ترى هذه الرسالة، فإن الرابط يعمل!</p>
          <Button onClick={() => window.location.href = '/children/learn'} className="bg-blue-600 hover:bg-blue-700">
            العودة للتعلم
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}