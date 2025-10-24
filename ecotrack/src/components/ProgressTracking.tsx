import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingDown, TrendingUp, Target, Calendar } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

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

interface ProgressTrackingProps {
  calculations: FootprintCalculation[];
}

export default function ProgressTracking({ calculations }: ProgressTrackingProps) {
  if (calculations.length < 2) {
    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Progress Tracking</h2>
          <p className="text-gray-600">Monitor your sustainability journey over time</p>
        </div>

        <Card className="border-dashed">
          <CardContent className="py-12 text-center">
            <Calendar className="w-16 h-16 mx-auto mb-4 text-gray-300" />
            <p className="text-gray-600">Not enough data to show progress</p>
            <p className="text-sm text-gray-500 mt-2">
              You need at least 2 calculations to track your progress
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const sortedCalculations = [...calculations].sort((a, b) => 
    new Date(a.date).getTime() - new Date(b.date).getTime()
  );

  const chartData = sortedCalculations.map((calc, index) => ({
    name: `Calc ${index + 1}`,
    date: new Date(calc.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    Total: parseFloat(calc.emissions.total.toFixed(2)),
    Transportation: parseFloat(calc.emissions.transportation.toFixed(2)),
    Energy: parseFloat(calc.emissions.energy.toFixed(2)),
    Diet: parseFloat(calc.emissions.diet.toFixed(2)),
    Waste: parseFloat(calc.emissions.waste.toFixed(2)),
  }));

  const firstFootprint = sortedCalculations[0].emissions.total;
  const latestFootprint = sortedCalculations[sortedCalculations.length - 1].emissions.total;
  const totalChange = ((latestFootprint - firstFootprint) / firstFootprint) * 100;
  const parisTarget = 2.0;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Progress Tracking</h2>
        <p className="text-gray-600">Monitor your sustainability journey over time</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className={totalChange < 0 ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600 flex items-center gap-2">
              {totalChange < 0 ? (
                <TrendingDown className="w-4 h-4 text-green-600" />
              ) : (
                <TrendingUp className="w-4 h-4 text-red-600" />
              )}
              Total Change
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className={`text-3xl font-bold ${totalChange < 0 ? 'text-green-600' : 'text-red-600'}`}>
              {totalChange > 0 ? '+' : ''}{totalChange.toFixed(1)}%
            </div>
            <div className="text-sm text-gray-600 mt-1">Since first calculation</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Current Footprint</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-blue-600">{latestFootprint.toFixed(2)}t</div>
            <div className="text-sm text-gray-600 mt-1">CO₂e per year</div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-blue-50 to-purple-50 border-blue-200">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600 flex items-center gap-2">
              <Target className="w-4 h-4 text-blue-600" />
              Paris Agreement Goal
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-blue-600">{parisTarget}t</div>
            <div className="text-sm text-gray-600 mt-1">Target by 2030</div>
          </CardContent>
        </Card>
      </div>

      {latestFootprint > parisTarget && (
        <Alert className="bg-orange-50 border-orange-200">
          <Target className="h-4 w-4 text-orange-600" />
          <AlertTitle className="text-orange-900">Paris Agreement Target</AlertTitle>
          <AlertDescription className="text-orange-800">
            You need to reduce your footprint by {(latestFootprint - parisTarget).toFixed(2)}t CO₂e 
            ({((latestFootprint - parisTarget) / latestFootprint * 100).toFixed(0)}%) to reach the 2.0t target.
          </AlertDescription>
        </Alert>
      )}

      {latestFootprint <= parisTarget && (
        <Alert className="bg-green-50 border-green-200">
          <Target className="h-4 w-4 text-green-600" />
          <AlertTitle className="text-green-900">Congratulations!</AlertTitle>
          <AlertDescription className="text-green-800">
            You've achieved the Paris Agreement target of 2.0t CO₂e per year! Keep up the great work!
          </AlertDescription>
        </Alert>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Footprint Trend Over Time</CardTitle>
          <CardDescription>Track your emissions across all categories</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-96">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis label={{ value: 'Tonnes CO₂e', angle: -90, position: 'insideLeft' }} />
                <Tooltip />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="Total" 
                  stroke="#3b82f6" 
                  strokeWidth={3}
                  dot={{ r: 5 }}
                />
                <Line 
                  type="monotone" 
                  dataKey="Transportation" 
                  stroke="#10b981" 
                  strokeWidth={2}
                  dot={{ r: 4 }}
                />
                <Line 
                  type="monotone" 
                  dataKey="Energy" 
                  stroke="#6366f1" 
                  strokeWidth={2}
                  dot={{ r: 4 }}
                />
                <Line 
                  type="monotone" 
                  dataKey="Diet" 
                  stroke="#f59e0b" 
                  strokeWidth={2}
                  dot={{ r: 4 }}
                />
                <Line 
                  type="monotone" 
                  dataKey="Waste" 
                  stroke="#8b5cf6" 
                  strokeWidth={2}
                  dot={{ r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle>First Calculation</CardTitle>
            <CardDescription>
              {new Date(sortedCalculations[0].date).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Total Footprint:</span>
                <span className="text-2xl font-bold text-blue-600">{firstFootprint.toFixed(2)}t</span>
              </div>
              <div className="grid grid-cols-2 gap-2 pt-2 border-t">
                <div>
                  <div className="text-xs text-gray-600">Transportation</div>
                  <div className="font-semibold text-green-600">
                    {sortedCalculations[0].emissions.transportation.toFixed(2)}t
                  </div>
                </div>
                <div>
                  <div className="text-xs text-gray-600">Energy</div>
                  <div className="font-semibold text-blue-600">
                    {sortedCalculations[0].emissions.energy.toFixed(2)}t
                  </div>
                </div>
                <div>
                  <div className="text-xs text-gray-600">Diet</div>
                  <div className="font-semibold text-orange-600">
                    {sortedCalculations[0].emissions.diet.toFixed(2)}t
                  </div>
                </div>
                <div>
                  <div className="text-xs text-gray-600">Waste</div>
                  <div className="font-semibold text-purple-600">
                    {sortedCalculations[0].emissions.waste.toFixed(2)}t
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Latest Calculation</CardTitle>
            <CardDescription>
              {new Date(sortedCalculations[sortedCalculations.length - 1].date).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Total Footprint:</span>
                <span className="text-2xl font-bold text-blue-600">{latestFootprint.toFixed(2)}t</span>
              </div>
              <div className="grid grid-cols-2 gap-2 pt-2 border-t">
                <div>
                  <div className="text-xs text-gray-600">Transportation</div>
                  <div className="font-semibold text-green-600">
                    {sortedCalculations[sortedCalculations.length - 1].emissions.transportation.toFixed(2)}t
                  </div>
                </div>
                <div>
                  <div className="text-xs text-gray-600">Energy</div>
                  <div className="font-semibold text-blue-600">
                    {sortedCalculations[sortedCalculations.length - 1].emissions.energy.toFixed(2)}t
                  </div>
                </div>
                <div>
                  <div className="text-xs text-gray-600">Diet</div>
                  <div className="font-semibold text-orange-600">
                    {sortedCalculations[sortedCalculations.length - 1].emissions.diet.toFixed(2)}t
                  </div>
                </div>
                <div>
                  <div className="text-xs text-gray-600">Waste</div>
                  <div className="font-semibold text-purple-600">
                    {sortedCalculations[sortedCalculations.length - 1].emissions.waste.toFixed(2)}t
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-gradient-to-br from-green-50 to-emerald-50">
        <CardHeader>
          <CardTitle>Achievements & Milestones</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {calculations.length >= 5 && (
              <div className="flex items-center gap-3 p-3 bg-white rounded-lg">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <div className="font-semibold">Consistent Tracker</div>
                  <div className="text-sm text-gray-600">Completed 5+ calculations</div>
                </div>
              </div>
            )}
            {totalChange < -10 && (
              <div className="flex items-center gap-3 p-3 bg-white rounded-lg">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <TrendingDown className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <div className="font-semibold">Great Progress!</div>
                  <div className="text-sm text-gray-600">Reduced footprint by over 10%</div>
                </div>
              </div>
            )}
            {latestFootprint <= parisTarget && (
              <div className="flex items-center gap-3 p-3 bg-white rounded-lg">
                <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                  <Target className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <div className="font-semibold">Paris Agreement Champion</div>
                  <div className="text-sm text-gray-600">Achieved the 2.0t CO₂e target</div>
                </div>
              </div>
            )}
            {calculations.length < 5 && totalChange >= -10 && latestFootprint > parisTarget && (
              <div className="text-center py-4 text-gray-600">
                <p>Keep tracking your footprint to unlock achievements!</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
