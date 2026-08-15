import cloudinary from 'cloudinary';
import dotenv from 'dotenv';

dotenv.config();

const hasCloudinaryConfig =
  Boolean(process.env.CLOUDINARY_CLOUD_NAME) &&
  Boolean(process.env.CLOUDINARY_API_KEY) &&
  Boolean(process.env.CLOUDINARY_API_SECRET);

console.log('☁️ Cloudinary Config:');
console.log(
  'Cloud Name:',
  process.env.CLOUDINARY_CLOUD_NAME ? '✅ Set' : '❌ Not Set'
);
console.log(
  'API Key:',
  process.env.CLOUDINARY_API_KEY ? '✅ Set' : '❌ Not Set'
);
console.log(
  'API Secret:',
  process.env.CLOUDINARY_API_SECRET ? '✅ Set' : '❌ Not Set'
);

cloudinary.v2.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
});

const testCloudinary = async () => {
  if (!hasCloudinaryConfig) {
    console.log(
      'ℹ️ Cloudinary credentials not configured. Skipping Cloudinary connection test.'
    );
    return false;
  }

  try {
    console.log('🔄 Testing Cloudinary connection...');

    const result = await cloudinary.v2.api.ping();

    console.log('✅ Cloudinary connection successful!');
    console.log('📊 Status:', result.status);

    return true;
  } catch (error) {
    console.error('❌ Cloudinary connection failed:');
    console.error('📊 Status:', error.http_code || 'N/A');
    console.error('📊 Message:', error.message);

    if (error.http_code === 403) {
      console.error('🔑 Possible Cloudinary configuration issue.');
    }

    return false;
  }
};

// Only test Cloudinary when credentials are available.
// The application can start without Cloudinary for CI/API tests.
if (hasCloudinaryConfig) {
  testCloudinary();
} else {
  console.log(
    'ℹ️ Cloudinary is not configured. Continuing without Cloudinary.'
  );
}

export default cloudinary.v2;