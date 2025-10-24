import { useState } from 'react';
import { Leaf, Calculator, Camera, Wind, Map, History, TrendingUp } from 'lucide-react';
import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider } from '@/components/ui/sidebar';
import CarbonCalculator from './components/CarbonCalculator';
import VehicleScanner from './components/VehicleScanner';
import AirQualityMonitor from './components/AirQualityMonitor';
import IndiaEmissionsMap from './components/IndiaEmissionsMap';
import CalculationHistory from './components/CalculationHistory';
import ProgressTracking from './components/ProgressTracking';

interface FootprintCalculation {
  id: string;
  date: Date;
  transportation: {
    carKm: number;
    airHours: number;
  };
  energy: {
    electricityKwh: number;
  };
  diet: string;
  waste: {
    monthlyKg: number;
  };
  emissions: {
    transportation: number;
    energy: number;
    diet: number;
    waste: number;
    total: number;
  };
}

function App() {
  const [activeView, setActiveView] = useState('calculator');
  const [calculations, setCalculations] = useState<FootprintCalculation[]>([]);

  const addCalculation = (calculation: FootprintCalculation) => {
    setCalculations([calculation, ...calculations]);
  };

  const menuItems = [
    { id: 'calculator', label: 'Carbon Calculator', icon: Calculator },
    { id: 'scanner', label: 'Vehicle Scanner', icon: Camera },
    { id: 'air-quality', label: 'Air Quality', icon: Wind },
    { id: 'emissions-map', label: 'India Emissions Map', icon: Map },
    { id: 'history', label: 'Calculation History', icon: History },
    { id: 'progress', label: 'Progress Tracking', icon: TrendingUp },
  ];

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-gradient-to-br from-green-50 to-emerald-50">
        <Sidebar>
          <SidebarContent>
            <div className="p-4 border-b">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center">
                  <Leaf className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900">EcoTrack</h1>
                  <p className="text-xs text-gray-600">Carbon Footprint Tracker</p>
                </div>
              </div>
            </div>
            
            <SidebarGroup>
              <SidebarGroupLabel>Features</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {menuItems.map((item) => (
                    <SidebarMenuItem key={item.id}>
                      <SidebarMenuButton
                        onClick={() => setActiveView(item.id)}
                        isActive={activeView === item.id}
                      >
                        <item.icon className="w-4 h-4" />
                        <span>{item.label}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            <div className="mt-auto p-4 border-t">
              <div className="bg-blue-50 rounded-lg p-3">
                <p className="text-xs font-semibold text-blue-900 mb-1">Impact Tracker</p>
                <p className="text-xs text-blue-700">Global Average: 4.7t CO₂e/year</p>
                <p className="text-xs text-blue-700">Paris Target: 2.0t CO₂e/year</p>
              </div>
            </div>
          </SidebarContent>
        </Sidebar>

        <main className="flex-1 p-6 overflow-auto">
          {activeView === 'calculator' && (
            <CarbonCalculator onCalculationComplete={addCalculation} />
          )}
          {activeView === 'scanner' && <VehicleScanner />}
          {activeView === 'air-quality' && <AirQualityMonitor />}
          {activeView === 'emissions-map' && <IndiaEmissionsMap />}
          {activeView === 'history' && <CalculationHistory calculations={calculations} />}
          {activeView === 'progress' && <ProgressTracking calculations={calculations} />}
        </main>
      </div>
    </SidebarProvider>
  );
}

export default App;
