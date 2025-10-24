import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { Car, Zap, Utensils, Trash2, TrendingDown, TrendingUp } from 'lucide-react';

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

interface CarbonCalculatorProps {
  onCalculationComplete: (calculation: FootprintCalculation) => void;
}

const dietEmissions: Record<string, number> = {
  vegan: 1.5,
  vegetarian: 2.5,
  'light-meat': 3.3,
  'medium-meat': 4.0,
  'heavy-meat': 5.0,
};

const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#8b5cf6'];

export default function CarbonCalculator({ onCalculationComplete }: CarbonCalculatorProps) {
  const [carKm, setCarKm] = useState('');
  const [airHours, setAirHours] = useState('');
  const [electricityKwh, setElectricityKwh] = useState('');
  const [diet, setDiet] = useState('medium-meat');
  const [wasteKg, setWasteKg] = useState('');
  const [result, setResult] = useState<FootprintCalculation | null>(null);

  const calculateFootprint = () => {
    const transportationEmissions = 
      (parseFloat(carKm) || 0) * 0.0002 + 
      (parseFloat(airHours) || 0) * 0.09;
    
    const energyEmissions = (parseFloat(electricityKwh) || 0) * 12 * 0.0007;
    const dietEmissionsValue = dietEmissions[diet];
    const wasteEmissions = (parseFloat(wasteKg) || 0) * 12 * 0.0012;
    
    const total = transportationEmissions + energyEmissions + dietEmissionsValue + wasteEmissions;

    const calculation: FootprintCalculation = {
      id: Date.now().toString(),
      date: new Date(),
      transportation: {
        carKm: parseFloat(carKm) || 0,
        airHours: parseFloat(airHours) || 0,
      },
      energy: {
        electricityKwh: parseFloat(electricityKwh) || 0,
      },
      diet,
      waste: {
        monthlyKg: parseFloat(wasteKg) || 0,
      },
      emissions: {
        transportation: transportationEmissions,
        energy: energyEmissions,
        diet: dietEmissionsValue,
        waste: wasteEmissions,
        total,
      },
    };

    setResult(calculation);
    onCalculationComplete(calculation);
  };

  const getRecommendations = () => {
    if (!result) return [];
    const recommendations = [];

    if (result.emissions.transportation > 1.5) {
      recommendations.push('Consider using public transport or carpooling to reduce transportation emissions');
    }
    if (result.emissions.energy > 1.0) {
      recommendations.push('Switch to energy-efficient appliances and LED bulbs');
    }
    if (result.diet === 'heavy-meat' || result.diet === 'medium-meat') {
      recommendations.push('Reduce meat consumption by having 1-2 meat-free days per week');
    }
    if (result.emissions.waste > 0.5) {
      recommendations.push('Increase recycling and composting to reduce waste emissions');
    }

    return recommendations;
  };

  const chartData = result ? [
    { name: 'Transportation', value: result.emissions.transportation },
    { name: 'Energy', value: result.emissions.energy },
    { name: 'Diet', value: result.emissions.diet },
    { name: 'Waste', value: result.emissions.waste },
  ] : [];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Carbon Footprint Calculator</h2>
        <p className="text-gray-600">Calculate your annual carbon footprint across key lifestyle categories</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Car className="w-5 h-5 text-green-600" />
              Transportation
            </CardTitle>
            <CardDescription>Track your travel emissions</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="carKm">Car Travel (km/year)</Label>
              <Input
                id="carKm"
                type="number"
                placeholder="e.g., 10000"
                value={carKm}
                onChange={(e) => setCarKm(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="airHours">Air Travel (hours/year)</Label>
              <Input
                id="airHours"
                type="number"
                placeholder="e.g., 20"
                value={airHours}
                onChange={(e) => setAirHours(e.target.value)}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-blue-600" />
              Household Energy
            </CardTitle>
            <CardDescription>Monitor your energy consumption</CardDescription>
          </CardHeader>
          <CardContent>
            <div>
              <Label htmlFor="electricity">Monthly Electricity (kWh)</Label>
              <Input
                id="electricity"
                type="number"
                placeholder="e.g., 300"
                value={electricityKwh}
                onChange={(e) => setElectricityKwh(e.target.value)}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Utensils className="w-5 h-5 text-orange-600" />
              Diet
            </CardTitle>
            <CardDescription>Your dietary impact</CardDescription>
          </CardHeader>
          <CardContent>
            <div>
              <Label htmlFor="diet">Diet Type</Label>
              <Select value={diet} onValueChange={setDiet}>
                <SelectTrigger id="diet">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="vegan">Vegan (1.5t CO₂e/year)</SelectItem>
                  <SelectItem value="vegetarian">Vegetarian (2.5t CO₂e/year)</SelectItem>
                  <SelectItem value="light-meat">Light Meat (3.3t CO₂e/year)</SelectItem>
                  <SelectItem value="medium-meat">Medium Meat (4.0t CO₂e/year)</SelectItem>
                  <SelectItem value="heavy-meat">Heavy Meat (5.0t CO₂e/year)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Trash2 className="w-5 h-5 text-purple-600" />
              Waste Management
            </CardTitle>
            <CardDescription>Track your waste production</CardDescription>
          </CardHeader>
          <CardContent>
            <div>
              <Label htmlFor="waste">Monthly Waste (kg)</Label>
              <Input
                id="waste"
                type="number"
                placeholder="e.g., 50"
                value={wasteKg}
                onChange={(e) => setWasteKg(e.target.value)}
              />
            </div>
          </CardContent>
        </Card>
      </div>

      <Button 
        onClick={calculateFootprint} 
        className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700"
        size="lg"
      >
        Calculate My Carbon Footprint
      </Button>

      {result && (
        <div className="space-y-6">
          <Card className="border-2 border-green-200 bg-gradient-to-br from-green-50 to-emerald-50">
            <CardHeader>
              <CardTitle className="text-2xl">Your Carbon Footprint</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center">
                <div className="text-5xl font-bold text-green-600 mb-2">
                  {result.emissions.total.toFixed(2)}
                </div>
                <div className="text-xl text-gray-700">tonnes CO₂e per year</div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white rounded-lg p-4 text-center">
                  <div className="text-sm text-gray-600 mb-1">vs Global Average</div>
                  <div className={`text-2xl font-bold flex items-center justify-center gap-2 ${
                    result.emissions.total < 4.7 ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {result.emissions.total < 4.7 ? (
                      <TrendingDown className="w-6 h-6" />
                    ) : (
                      <TrendingUp className="w-6 h-6" />
                    )}
                    {((result.emissions.total - 4.7) / 4.7 * 100).toFixed(0)}%
                  </div>
                </div>
                <div className="bg-white rounded-lg p-4 text-center">
                  <div className="text-sm text-gray-600 mb-1">vs Paris Target</div>
                  <div className={`text-2xl font-bold flex items-center justify-center gap-2 ${
                    result.emissions.total < 2.0 ? 'text-green-600' : 'text-orange-600'
                  }`}>
                    {result.emissions.total < 2.0 ? (
                      <TrendingDown className="w-6 h-6" />
                    ) : (
                      <TrendingUp className="w-6 h-6" />
                    )}
                    {((result.emissions.total - 2.0) / 2.0 * 100).toFixed(0)}%
                  </div>
                </div>
              </div>

              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={chartData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {chartData.map((_, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div className="space-y-2">
                <h3 className="font-semibold text-lg">Emission Breakdown:</h3>
                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-white rounded p-3">
                    <div className="text-sm text-gray-600">Transportation</div>
                    <div className="text-lg font-bold text-green-600">
                      {result.emissions.transportation.toFixed(2)}t
                    </div>
                  </div>
                  <div className="bg-white rounded p-3">
                    <div className="text-sm text-gray-600">Energy</div>
                    <div className="text-lg font-bold text-blue-600">
                      {result.emissions.energy.toFixed(2)}t
                    </div>
                  </div>
                  <div className="bg-white rounded p-3">
                    <div className="text-sm text-gray-600">Diet</div>
                    <div className="text-lg font-bold text-orange-600">
                      {result.emissions.diet.toFixed(2)}t
                    </div>
                  </div>
                  <div className="bg-white rounded p-3">
                    <div className="text-sm text-gray-600">Waste</div>
                    <div className="text-lg font-bold text-purple-600">
                      {result.emissions.waste.toFixed(2)}t
                    </div>
                  </div>
                </div>
              </div>

              {getRecommendations().length > 0 && (
                <div className="bg-white rounded-lg p-4">
                  <h3 className="font-semibold text-lg mb-3">Personalized Recommendations:</h3>
                  <ul className="space-y-2">
                    {getRecommendations().map((rec, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <span className="text-green-600 mt-1">•</span>
                        <span className="text-gray-700">{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
