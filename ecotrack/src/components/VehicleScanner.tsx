import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Upload, Camera, Video, AlertCircle } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

interface VehicleAnalysis {
  id: string;
  type: string;
  make: string;
  model: string;
  color: string;
  fuelType: string;
  engineCapacity: string;
  year: number;
  condition: string;
  co2PerKm: number;
  annualCo2: number;
  fuelEfficiency: string;
  environmentalRating: string;
  confidence: number;
  identificationBasis: string;
}

export default function VehicleScanner() {
  const [uploadType, setUploadType] = useState<'photo' | 'video' | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [results, setResults] = useState<VehicleAnalysis[]>([]);

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setAnalyzing(true);

    setTimeout(() => {
      const mockResults: VehicleAnalysis[] = [
        {
          id: '1',
          type: 'Sedan',
          make: 'Maruti Suzuki',
          model: 'Swift',
          color: 'Red',
          fuelType: 'Petrol',
          engineCapacity: '1.2L',
          year: 2020,
          condition: 'Good',
          co2PerKm: 112,
          annualCo2: 2.24,
          fuelEfficiency: '22 km/l',
          environmentalRating: 'Medium',
          confidence: 87,
          identificationBasis: 'Body shape, headlight design, grille pattern',
        },
        {
          id: '2',
          type: 'SUV',
          make: 'Hyundai',
          model: 'Creta',
          color: 'White',
          fuelType: 'Diesel',
          engineCapacity: '1.5L',
          year: 2021,
          condition: 'Excellent',
          co2PerKm: 128,
          annualCo2: 2.56,
          fuelEfficiency: '18 km/l',
          environmentalRating: 'Medium',
          confidence: 92,
          identificationBasis: 'Logo, body design, wheel configuration',
        },
      ];

      setResults(mockResults);
      setAnalyzing(false);
    }, 2000);
  };

  const getRatingColor = (rating: string) => {
    switch (rating.toLowerCase()) {
      case 'low':
        return 'bg-green-100 text-green-800';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'high':
        return 'bg-orange-100 text-orange-800';
      case 'very high':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const totalVehicles = results.length;
  const totalAnnualEmissions = results.reduce((sum, v) => sum + v.annualCo2, 0);
  const averageEmissions = totalVehicles > 0 ? totalAnnualEmissions / totalVehicles : 0;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Vehicle Carbon Scanner</h2>
        <p className="text-gray-600">AI-powered vehicle identification and emission analysis</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="cursor-pointer hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Camera className="w-5 h-5 text-blue-600" />
              Photo Upload
            </CardTitle>
            <CardDescription>Analyze stationary vehicles in images</CardDescription>
          </CardHeader>
          <CardContent>
            <label htmlFor="photo-upload" className="cursor-pointer">
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-500 transition-colors">
                <Upload className="w-12 h-12 mx-auto mb-3 text-gray-400" />
                <p className="text-sm text-gray-600">Click to upload photo</p>
                <p className="text-xs text-gray-500 mt-1">PNG, JPG up to 10MB</p>
              </div>
              <input
                id="photo-upload"
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  setUploadType('photo');
                  handleFileUpload(e);
                }}
              />
            </label>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Video className="w-5 h-5 text-purple-600" />
              Video Upload
            </CardTitle>
            <CardDescription>Track moving vehicles across frames</CardDescription>
          </CardHeader>
          <CardContent>
            <label htmlFor="video-upload" className="cursor-pointer">
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-purple-500 transition-colors">
                <Upload className="w-12 h-12 mx-auto mb-3 text-gray-400" />
                <p className="text-sm text-gray-600">Click to upload video</p>
                <p className="text-xs text-gray-500 mt-1">MP4, MOV up to 50MB</p>
              </div>
              <input
                id="video-upload"
                type="file"
                accept="video/*"
                className="hidden"
                onChange={(e) => {
                  setUploadType('video');
                  handleFileUpload(e);
                }}
              />
            </label>
          </CardContent>
        </Card>
      </div>

      {analyzing && (
        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            Analyzing {uploadType}... AI is identifying vehicles and calculating emissions...
          </AlertDescription>
        </Alert>
      )}

      {results.length > 0 && (
        <div className="space-y-6">
          <Card className="bg-gradient-to-br from-blue-50 to-purple-50">
            <CardHeader>
              <CardTitle>Analysis Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-white rounded-lg p-4 text-center">
                  <div className="text-sm text-gray-600 mb-1">Total Vehicles</div>
                  <div className="text-3xl font-bold text-blue-600">{totalVehicles}</div>
                </div>
                <div className="bg-white rounded-lg p-4 text-center">
                  <div className="text-sm text-gray-600 mb-1">Combined Annual CO₂</div>
                  <div className="text-3xl font-bold text-purple-600">
                    {totalAnnualEmissions.toFixed(2)}t
                  </div>
                </div>
                <div className="bg-white rounded-lg p-4 text-center">
                  <div className="text-sm text-gray-600 mb-1">Average per Vehicle</div>
                  <div className="text-3xl font-bold text-orange-600">
                    {averageEmissions.toFixed(2)}t
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-4">
            <h3 className="text-xl font-semibold">Detected Vehicles</h3>
            {results.map((vehicle, index) => (
              <Card key={vehicle.id} className="border-l-4 border-l-blue-500">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-xl">
                        Vehicle {index + 1}: {vehicle.make} {vehicle.model}
                      </CardTitle>
                      <CardDescription>
                        {vehicle.year} • {vehicle.type} • {vehicle.color}
                      </CardDescription>
                    </div>
                    <Badge className={getRatingColor(vehicle.environmentalRating)}>
                      {vehicle.environmentalRating} Impact
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <div className="text-sm text-gray-600">Fuel Type</div>
                      <div className="font-semibold">{vehicle.fuelType}</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-600">Engine</div>
                      <div className="font-semibold">{vehicle.engineCapacity}</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-600">Condition</div>
                      <div className="font-semibold">{vehicle.condition}</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-600">Confidence</div>
                      <div className="font-semibold">{vehicle.confidence}%</div>
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                    <h4 className="font-semibold text-sm">Emission Analysis</h4>
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <div className="text-xs text-gray-600">CO₂ per km</div>
                        <div className="text-lg font-bold text-red-600">{vehicle.co2PerKm}g</div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-600">Annual CO₂</div>
                        <div className="text-lg font-bold text-orange-600">
                          {vehicle.annualCo2}t
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-600">Fuel Efficiency</div>
                        <div className="text-lg font-bold text-green-600">
                          {vehicle.fuelEfficiency}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="text-sm">
                    <span className="text-gray-600">Identification basis: </span>
                    <span className="text-gray-800">{vehicle.identificationBasis}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {results.length === 0 && !analyzing && (
        <Card className="border-dashed">
          <CardContent className="py-12 text-center">
            <Camera className="w-16 h-16 mx-auto mb-4 text-gray-300" />
            <p className="text-gray-600">Upload a photo or video to start analyzing vehicles</p>
            <p className="text-sm text-gray-500 mt-2">
              Our AI will detect all vehicles and calculate their carbon emissions
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
