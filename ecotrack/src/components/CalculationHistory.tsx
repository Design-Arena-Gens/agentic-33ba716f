import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, Car, Zap, Utensils, Trash2 } from 'lucide-react';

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

interface CalculationHistoryProps {
  calculations: FootprintCalculation[];
}

export default function CalculationHistory({ calculations }: CalculationHistoryProps) {
  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getDietLabel = (diet: string) => {
    const labels: Record<string, string> = {
      'vegan': 'Vegan',
      'vegetarian': 'Vegetarian',
      'light-meat': 'Light Meat',
      'medium-meat': 'Medium Meat',
      'heavy-meat': 'Heavy Meat',
    };
    return labels[diet] || diet;
  };

  const getEmissionColor = (total: number) => {
    if (total < 2.0) return 'text-green-600';
    if (total < 4.7) return 'text-yellow-600';
    if (total < 7.0) return 'text-orange-600';
    return 'text-red-600';
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Calculation History</h2>
        <p className="text-gray-600">Review your past carbon footprint calculations</p>
      </div>

      {calculations.length === 0 ? (
        <Card className="border-dashed">
          <CardContent className="py-12 text-center">
            <Calendar className="w-16 h-16 mx-auto mb-4 text-gray-300" />
            <p className="text-gray-600">No calculations yet</p>
            <p className="text-sm text-gray-500 mt-2">
              Use the Carbon Calculator to create your first calculation
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          <Card className="bg-gradient-to-br from-green-50 to-emerald-50">
            <CardHeader>
              <CardTitle>Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-white rounded-lg p-3 text-center">
                  <div className="text-sm text-gray-600 mb-1">Total Calculations</div>
                  <div className="text-3xl font-bold text-blue-600">{calculations.length}</div>
                </div>
                <div className="bg-white rounded-lg p-3 text-center">
                  <div className="text-sm text-gray-600 mb-1">Latest Footprint</div>
                  <div className="text-3xl font-bold text-green-600">
                    {calculations[0]?.emissions.total.toFixed(2)}t
                  </div>
                </div>
                <div className="bg-white rounded-lg p-3 text-center">
                  <div className="text-sm text-gray-600 mb-1">Average Footprint</div>
                  <div className="text-3xl font-bold text-orange-600">
                    {(calculations.reduce((sum, c) => sum + c.emissions.total, 0) / calculations.length).toFixed(2)}t
                  </div>
                </div>
                <div className="bg-white rounded-lg p-3 text-center">
                  <div className="text-sm text-gray-600 mb-1">Best Result</div>
                  <div className="text-3xl font-bold text-purple-600">
                    {Math.min(...calculations.map(c => c.emissions.total)).toFixed(2)}t
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {calculations.map((calc, index) => (
            <Card key={calc.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Calendar className="w-5 h-5 text-blue-600" />
                      Calculation #{calculations.length - index}
                    </CardTitle>
                    <CardDescription className="mt-1">{formatDate(calc.date)}</CardDescription>
                  </div>
                  <div className="text-right">
                    <div className={`text-3xl font-bold ${getEmissionColor(calc.emissions.total)}`}>
                      {calc.emissions.total.toFixed(2)}t
                    </div>
                    <div className="text-sm text-gray-600">CO₂e per year</div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-green-50 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <Car className="w-5 h-5 text-green-600" />
                      <h4 className="font-semibold">Transportation</h4>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Car Travel:</span>
                        <span className="font-semibold">{calc.transportation.carKm.toLocaleString()} km/year</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Air Travel:</span>
                        <span className="font-semibold">{calc.transportation.airHours} hours/year</span>
                      </div>
                      <div className="flex justify-between pt-2 border-t">
                        <span className="text-gray-600">Emissions:</span>
                        <span className="font-bold text-green-600">{calc.emissions.transportation.toFixed(2)}t</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-blue-50 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <Zap className="w-5 h-5 text-blue-600" />
                      <h4 className="font-semibold">Energy</h4>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Monthly Electricity:</span>
                        <span className="font-semibold">{calc.energy.electricityKwh} kWh</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Annual Electricity:</span>
                        <span className="font-semibold">{(calc.energy.electricityKwh * 12).toLocaleString()} kWh</span>
                      </div>
                      <div className="flex justify-between pt-2 border-t">
                        <span className="text-gray-600">Emissions:</span>
                        <span className="font-bold text-blue-600">{calc.emissions.energy.toFixed(2)}t</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-orange-50 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <Utensils className="w-5 h-5 text-orange-600" />
                      <h4 className="font-semibold">Diet</h4>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Diet Type:</span>
                        <Badge variant="outline">{getDietLabel(calc.diet)}</Badge>
                      </div>
                      <div className="flex justify-between pt-2 border-t">
                        <span className="text-gray-600">Emissions:</span>
                        <span className="font-bold text-orange-600">{calc.emissions.diet.toFixed(2)}t</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-purple-50 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <Trash2 className="w-5 h-5 text-purple-600" />
                      <h4 className="font-semibold">Waste</h4>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Monthly Waste:</span>
                        <span className="font-semibold">{calc.waste.monthlyKg} kg</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Annual Waste:</span>
                        <span className="font-semibold">{(calc.waste.monthlyKg * 12).toLocaleString()} kg</span>
                      </div>
                      <div className="flex justify-between pt-2 border-t">
                        <span className="text-gray-600">Emissions:</span>
                        <span className="font-bold text-purple-600">{calc.emissions.waste.toFixed(2)}t</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-sm text-gray-600">vs Global Average (4.7t): </span>
                      <span className={`font-semibold ${calc.emissions.total < 4.7 ? 'text-green-600' : 'text-red-600'}`}>
                        {calc.emissions.total < 4.7 ? '↓' : '↑'} {Math.abs(((calc.emissions.total - 4.7) / 4.7 * 100)).toFixed(0)}%
                      </span>
                    </div>
                    <div>
                      <span className="text-sm text-gray-600">vs Paris Target (2.0t): </span>
                      <span className={`font-semibold ${calc.emissions.total < 2.0 ? 'text-green-600' : 'text-orange-600'}`}>
                        {calc.emissions.total < 2.0 ? '↓' : '↑'} {Math.abs(((calc.emissions.total - 2.0) / 2.0 * 100)).toFixed(0)}%
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
