import React, { useState } from 'react';
import { Upload, X, Edit2, Trash2, Plus, Save, Image as ImageIcon, FileText } from 'lucide-react';

const Admin = () => {
  const [vehicles, setVehicles] = useState([
    {
      id: 1,
      year: '2019',
      make: 'Suzuki',
      model: 'Ciaz',
      price: '$8,500',
      location: 'Toronto, Ontario',
      transmission: 'Automatic',
      mileage: '68,000 km',
      color: 'Pearl White',
      seats: '5 Passengers',
      owners: '1 Owner',
      province: 'Ontario',
      carfaxAvailable: true,
      description: 'Clean title, safety-certified Suzuki Ciaz with a full service history. No accidents, original paint, rust-free body. Recently passed Ontario safety inspection. Carfax report available on request. An excellent fuel-efficient daily driver in outstanding condition.',
      features: [
        'Heated Seats',
        'Backup Camera',
        'Bluetooth Connectivity',
        'Alloy Wheels',
        'Keyless Entry',
        'Climate Control'
      ],
      images: []
    }
  ]);

  const [isAddingNew, setIsAddingNew] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);

  const [formData, setFormData] = useState({
    year: '',
    make: '',
    model: '',
    price: '',
    location: '',
    transmission: 'Automatic',
    mileage: '',
    color: '',
    seats: '',
    owners: '',
    province: 'Ontario',
    carfaxAvailable: false,
    description: '',
    features: [],
    images: []
  });

  const [featureInput, setFeatureInput] = useState('');
  const [bulkUploadMode, setBulkUploadMode] = useState(false);

  const transmissionOptions = ['Automatic', 'Manual', 'CVT', 'Semi-Automatic'];
  const provinceOptions = ['Ontario', 'Quebec', 'British Columbia', 'Alberta', 'Manitoba', 'Saskatchewan', 'Nova Scotia', 'New Brunswick', 'Prince Edward Island', 'Newfoundland and Labrador'];

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleAddFeature = () => {
    if (featureInput.trim() && !formData.features.includes(featureInput.trim())) {
      setFormData({
        ...formData,
        features: [...formData.features, featureInput.trim()]
      });
      setFeatureInput('');
    }
  };

  const handleRemoveFeature = (feature) => {
    setFormData({
      ...formData,
      features: formData.features.filter(f => f !== feature)
    });
  };

  const handleSingleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith('image/')) {
      // Simulate upload progress
      let progress = 0;
      const interval = setInterval(() => {
        progress += 10;
        setUploadProgress(progress);
        if (progress >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            const reader = new FileReader();
            reader.onload = (event) => {
              setFormData({
                ...formData,
                images: [...formData.images, { id: Date.now(), url: event.target.result, name: file.name }]
              });
              setUploadProgress(0);
            };
            reader.readAsDataURL(file);
          }, 500);
        }
      }, 100);
    }
  };

  const handleBulkImageUpload = (e) => {
    const files = Array.from(e.target.files);
    const imageFiles = files.filter(file => file.type.startsWith('image/'));
    
    let progress = 0;
    const interval = setInterval(() => {
      progress += 5;
      setUploadProgress(progress);
      if (progress >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          const newImages = [];
          let loadedCount = 0;
          
          imageFiles.forEach((file, index) => {
            const reader = new FileReader();
            reader.onload = (event) => {
              newImages.push({ id: Date.now() + index, url: event.target.result, name: file.name });
              loadedCount++;
              
              if (loadedCount === imageFiles.length) {
                setFormData({
                  ...formData,
                  images: [...formData.images, ...newImages]
                });
                setUploadProgress(0);
                setBulkUploadMode(false);
              }
            };
            reader.readAsDataURL(file);
          });
        }, 500);
      }
    }, 50);
  };

  const handleRemoveImage = (imageId) => {
    setFormData({
      ...formData,
      images: formData.images.filter(img => img.id !== imageId)
    });
  };

  const handleSaveVehicle = () => {
    if (editingId) {
      setVehicles(vehicles.map(v => v.id === editingId ? { ...formData, id: editingId } : v));
      setEditingId(null);
    } else {
      setVehicles([...vehicles, { ...formData, id: Date.now() }]);
      setIsAddingNew(false);
    }
    
    // Reset form
    setFormData({
      year: '',
      make: '',
      model: '',
      price: '',
      location: '',
      transmission: 'Automatic',
      mileage: '',
      color: '',
      seats: '',
      owners: '',
      province: 'Ontario',
      carfaxAvailable: false,
      description: '',
      features: [],
      images: []
    });
  };

  const handleEditVehicle = (vehicle) => {
    setFormData(vehicle);
    setEditingId(vehicle.id);
    setIsAddingNew(true);
  };

  const handleDeleteVehicle = (id) => {
    if (window.confirm('Are you sure you want to delete this vehicle?')) {
      setVehicles(vehicles.filter(v => v.id !== id));
    }
  };

  const handleCancel = () => {
    setIsAddingNew(false);
    setEditingId(null);
    setFormData({
      year: '',
      make: '',
      model: '',
      price: '',
      location: '',
      transmission: 'Automatic',
      mileage: '',
      color: '',
      seats: '',
      owners: '',
      province: 'Ontario',
      carfaxAvailable: false,
      description: '',
      features: [],
      images: []
    });
  };

  return (
    <div className="min-h-screen pt-24 sm:pt-28 lg:pt-32 pb-8 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: '#ebeeed' }}>
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6 lg:p-8 mb-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-2">Vehicle Inventory Admin</h1>
              <p className="text-sm sm:text-base text-gray-600">Manage your vehicle listings</p>
            </div>
            
            {!isAddingNew && (
              <button
                onClick={() => setIsAddingNew(true)}
                className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold px-4 sm:px-6 py-2.5 sm:py-3 rounded-md transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl w-full sm:w-auto justify-center"
              >
                <Plus className="w-5 h-5" />
                Add New Vehicle
              </button>
            )}
          </div>
        </div>

        {/* Add/Edit Vehicle Form */}
        {isAddingNew && (
          <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6 lg:p-8 mb-6">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-200">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
                {editingId ? 'Edit Vehicle' : 'Add New Vehicle'}
              </h2>
              <button
                onClick={handleCancel}
                className="text-gray-500 hover:text-red-600 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-6">
              {/* Basic Information */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Basic Information</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Year</label>
                    <input
                      type="text"
                      name="year"
                      value={formData.year}
                      onChange={handleInputChange}
                      placeholder="2019"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Make</label>
                    <input
                      type="text"
                      name="make"
                      value={formData.make}
                      onChange={handleInputChange}
                      placeholder="Suzuki"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Model</label>
                    <input
                      type="text"
                      name="model"
                      value={formData.model}
                      onChange={handleInputChange}
                      placeholder="Ciaz"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Price</label>
                    <input
                      type="text"
                      name="price"
                      value={formData.price}
                      onChange={handleInputChange}
                      placeholder="$8,500"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                    <input
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleInputChange}
                      placeholder="Toronto, Ontario"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Color</label>
                    <input
                      type="text"
                      name="color"
                      value={formData.color}
                      onChange={handleInputChange}
                      placeholder="Pearl White"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                    />
                  </div>
                </div>
              </div>

              {/* Vehicle Details */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Vehicle Details</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Transmission</label>
                    <select
                      name="transmission"
                      value={formData.transmission}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 bg-white"
                    >
                      {transmissionOptions.map(option => (
                        <option key={option} value={option}>{option}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Mileage</label>
                    <input
                      type="text"
                      name="mileage"
                      value={formData.mileage}
                      onChange={handleInputChange}
                      placeholder="68,000 km"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Seats</label>
                    <input
                      type="text"
                      name="seats"
                      value={formData.seats}
                      onChange={handleInputChange}
                      placeholder="5 Passengers"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Owners</label>
                    <input
                      type="text"
                      name="owners"
                      value={formData.owners}
                      onChange={handleInputChange}
                      placeholder="1 Owner"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Province</label>
                    <select
                      name="province"
                      value={formData.province}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 bg-white"
                    >
                      {provinceOptions.map(option => (
                        <option key={option} value={option}>{option}</option>
                      ))}
                    </select>
                  </div>

                  <div className="flex items-end">
                    <label className="flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        name="carfaxAvailable"
                        checked={formData.carfaxAvailable}
                        onChange={handleInputChange}
                        className="w-5 h-5 border-2 border-gray-300 rounded cursor-pointer focus:ring-2 focus:ring-red-500 accent-red-600 mr-3"
                      />
                      <span className="text-sm font-medium text-gray-700">CARFAX Available</span>
                    </label>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Description</h3>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Enter vehicle description..."
                  rows="5"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 resize-none"
                />
              </div>

              {/* Features */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Features & Equipment</h3>
                <div className="flex gap-2 mb-4">
                  <input
                    type="text"
                    value={featureInput}
                    onChange={(e) => setFeatureInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleAddFeature()}
                    placeholder="Add a feature..."
                    className="flex-1 px-4 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                  />
                  <button
                    onClick={handleAddFeature}
                    className="bg-red-600 hover:bg-red-700 text-white px-6 py-2.5 rounded-md transition-colors font-medium"
                  >
                    Add
                  </button>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {formData.features.map((feature, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full border border-blue-200"
                    >
                      <span className="text-sm font-medium">{feature}</span>
                      <button
                        onClick={() => handleRemoveFeature(feature)}
                        className="text-blue-700 hover:text-red-600 transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Image Upload */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Vehicle Images</h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                  {/* Single Image Upload */}
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 hover:border-red-500 transition-colors">
                    <label className="cursor-pointer flex flex-col items-center">
                      <ImageIcon className="w-12 h-12 text-gray-400 mb-2" />
                      <span className="text-sm font-medium text-gray-700 mb-1">Upload Single Image</span>
                      <span className="text-xs text-gray-500">PNG, JPG, JPEG up to 10MB</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleSingleImageUpload}
                        className="hidden"
                      />
                    </label>
                  </div>

                  {/* Bulk Image Upload */}
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 hover:border-red-500 transition-colors">
                    <label className="cursor-pointer flex flex-col items-center">
                      <FileText className="w-12 h-12 text-gray-400 mb-2" />
                      <span className="text-sm font-medium text-gray-700 mb-1">Upload Multiple Images</span>
                      <span className="text-xs text-gray-500">Select multiple files</span>
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handleBulkImageUpload}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>

                {/* Upload Progress */}
                {uploadProgress > 0 && uploadProgress < 100 && (
                  <div className="mb-4">
                    <div className="flex justify-between text-sm text-gray-600 mb-1">
                      <span>Uploading...</span>
                      <span>{uploadProgress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-red-600 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${uploadProgress}%` }}
                      />
                    </div>
                  </div>
                )}

                {/* Image Preview Grid */}
                {formData.images.length > 0 && (
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                    {formData.images.map((image) => (
                      <div key={image.id} className="relative group">
                        <img
                          src={image.url}
                          alt={image.name}
                          className="w-full h-32 object-cover rounded-lg border border-gray-200"
                        />
                        <button
                          onClick={() => handleRemoveImage(image.id)}
                          className="absolute top-2 right-2 bg-red-600 text-white p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-700"
                        >
                          <X className="w-4 h-4" />
                        </button>
                        <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-50 text-white text-xs p-2 rounded-b-lg truncate">
                          {image.name}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-gray-200">
                <button
                  onClick={handleSaveVehicle}
                  className="flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-3 rounded-md transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl"
                >
                  <Save className="w-5 h-5" />
                  {editingId ? 'Update Vehicle' : 'Save Vehicle'}
                </button>
                
                <button
                  onClick={handleCancel}
                  className="flex items-center justify-center gap-2 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold px-6 py-3 rounded-md transition-all duration-200"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Vehicle List */}
        <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6 lg:p-8">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6">Current Inventory</h2>
          
          <div className="space-y-4">
            {vehicles.map((vehicle) => (
              <div
                key={vehicle.id}
                className="border border-gray-200 rounded-lg p-4 hover:border-red-500 transition-colors"
              >
                <div className="flex flex-col lg:flex-row gap-4">
                  {/* Vehicle Image */}
                  <div className="w-full lg:w-48 h-32 bg-gray-200 rounded-lg flex items-center justify-center flex-shrink-0">
                    {vehicle.images && vehicle.images.length > 0 ? (
                      <img
                        src={vehicle.images[0].url}
                        alt={`${vehicle.year} ${vehicle.make} ${vehicle.model}`}
                        className="w-full h-full object-cover rounded-lg"
                      />
                    ) : (
                      <ImageIcon className="w-12 h-12 text-gray-400" />
                    )}
                  </div>

                  {/* Vehicle Info */}
                  <div className="flex-1">
                    <div className="flex flex-col sm:flex-row justify-between items-start gap-2 mb-3">
                      <div>
                        <h3 className="text-lg sm:text-xl font-bold text-gray-900">
                          {vehicle.year} {vehicle.make} {vehicle.model}
                        </h3>
                        <p className="text-sm text-gray-600">{vehicle.location}</p>
                      </div>
                      <div className="text-lg sm:text-xl font-bold text-red-600">{vehicle.price}</div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 text-sm mb-3">
                      <div>
                        <span className="text-gray-500">Transmission:</span>
                        <p className="font-medium text-gray-900">{vehicle.transmission}</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Mileage:</span>
                        <p className="font-medium text-gray-900">{vehicle.mileage}</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Color:</span>
                        <p className="font-medium text-gray-900">{vehicle.color}</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Seats:</span>
                        <p className="font-medium text-gray-900">{vehicle.seats}</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Owners:</span>
                        <p className="font-medium text-gray-900">{vehicle.owners}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-3">
                      {vehicle.features.slice(0, 4).map((feature, index) => (
                        <span
                          key={index}
                          className="bg-blue-50 text-blue-700 text-xs px-3 py-1 rounded-full border border-blue-200"
                        >
                          {feature}
                        </span>
                      ))}
                      {vehicle.features.length > 4 && (
                        <span className="bg-gray-100 text-gray-600 text-xs px-3 py-1 rounded-full">
                          +{vehicle.features.length - 4} more
                        </span>
                      )}
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEditVehicle(vehicle)}
                        className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md transition-colors text-sm font-medium"
                      >
                        <Edit2 className="w-4 h-4" />
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteVehicle(vehicle.id)}
                        className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md transition-colors text-sm font-medium"
                      >
                        <Trash2 className="w-4 h-4" />
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {vehicles.length === 0 && (
            <div className="text-center py-12">
              <ImageIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 text-lg">No vehicles in inventory</p>
              <p className="text-gray-400 text-sm">Click "Add New Vehicle" to get started</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Admin;