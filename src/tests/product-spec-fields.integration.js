import assert from "node:assert/strict";

const BASE_URL = process.env.TEST_API_URL || "http://127.0.0.1:4600/api/v1";

const dashboardHeaders = {
  "Content-Type": "application/json",
  "X-Hommywell-Client": "dashboard",
};

async function postJson(path, body, token) {
  const res = await fetch(`${BASE_URL}${path}`, {
    method: "POST",
    headers: {
      ...dashboardHeaders,
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify(body),
  });
  return { res, json: await res.json() };
}

async function patchJson(path, body, token) {
  const res = await fetch(`${BASE_URL}${path}`, {
    method: "PATCH",
    headers: {
      ...dashboardHeaders,
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(body),
  });
  return { res, json: await res.json() };
}

async function getJson(path, token) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: {
      ...dashboardHeaders,
      Authorization: `Bearer ${token}`,
    },
  });
  return { res, json: await res.json() };
}

const run = async () => {
  const sellerLogin = await postJson("/auth/login", {
    email: "seller@hommywell.com",
    password: "123456",
    requestedRole: "seller",
  });
  assert.equal(sellerLogin.json.success, true, sellerLogin.json.message || "seller login failed");
  const token = sellerLogin.json.data.accessToken;

  const cats = await getJson("/seller/products?limit=1", token);
  assert.equal(cats.json.success, true);

  const adminLogin = await postJson("/auth/login", {
    email: "admin@hommywell.com",
    password: "123456",
    requestedRole: "admin",
  });
  assert.equal(adminLogin.json.success, true);
  const adminToken = adminLogin.json.data.accessToken;

  const categoryList = await getJson("/admin/categories?limit=1", adminToken);
  assert.equal(categoryList.json.success, true);
  const categoryId = categoryList.json.data.items[0]?._id;
  assert.ok(categoryId, "need at least one category for test");

  const create = await postJson(
    "/seller/products",
    {
      name: `Spec fields test ${Date.now()}`,
      description: "Integration test product for electronics spec fields",
      price: 1999,
      stock: 5,
      categories: [categoryId],
      brand: "Hommywell",
      color: "White",
      powerRating: "2000W",
      capacity: "Single unit",
      voltage: "220-240V AC",
      material: "ABS plastic",
      energyRating: "3 Star",
      warranty: "1 year",
      dimensions: "Compact",
      careInstructions: "Wipe with a dry cloth",
      safetyNotes: "Do not cover while in use",
      rating: 4.5,
      badge: "Best Seller",
      images: [],
      variants: [],
    },
    token,
  );
  assert.equal(create.json.success, true, create.json.message || "create failed");
  const productId = create.json.data._id;

  const get1 = await getJson(`/seller/products/${productId}`, token);
  assert.equal(get1.json.success, true);
  const p1 = get1.json.data;
  assert.equal(p1.brand, "Hommywell");
  assert.equal(p1.color, "White");
  assert.equal(p1.powerRating, "2000W");
  assert.equal(p1.capacity, "Single unit");
  assert.equal(p1.voltage, "220-240V AC");
  assert.equal(p1.material, "ABS plastic");
  assert.equal(p1.energyRating, "3 Star");
  assert.equal(p1.warranty, "1 year");
  assert.equal(p1.dimensions, "Compact");
  assert.equal(p1.careInstructions, "Wipe with a dry cloth");
  assert.equal(p1.safetyNotes, "Do not cover while in use");
  assert.equal(p1.rating, 4.5);
  assert.equal(p1.badge, "Best Seller");

  const patch = await patchJson(
    `/seller/products/${productId}`,
    {
      name: p1.name,
      description: p1.description,
      price: p1.price,
      stock: p1.stock,
      categories: [categoryId],
      isActive: true,
      images: [],
      variants: [],
      brand: "Havells",
      color: "Black",
      powerRating: "1500W",
      capacity: "15L",
      voltage: "230V AC",
      material: "Stainless steel",
      energyRating: "5 Star",
      warranty: "2 years",
      dimensions: "Standard",
      careInstructions: "Unplug before cleaning",
      safetyNotes: "Use grounded power outlet",
      rating: 4.8,
      badge: "Top Rated",
      shippingUseDefault: true,
      discountPercentage: null,
      gstPercent: null,
      hsnCode: null,
    },
    token,
  );
  assert.equal(patch.json.success, true, patch.json.message || "patch failed");

  const get2 = await getJson(`/seller/products/${productId}`, token);
  assert.equal(get2.json.success, true);
  const p2 = get2.json.data;
  assert.equal(p2.brand, "Havells");
  assert.equal(p2.color, "Black");
  assert.equal(p2.powerRating, "1500W");
  assert.equal(p2.capacity, "15L");
  assert.equal(p2.voltage, "230V AC");
  assert.equal(p2.material, "Stainless steel");
  assert.equal(p2.energyRating, "5 Star");
  assert.equal(p2.warranty, "2 years");
  assert.equal(p2.dimensions, "Standard");
  assert.equal(p2.careInstructions, "Unplug before cleaning");
  assert.equal(p2.safetyNotes, "Use grounded power outlet");
  assert.equal(p2.rating, 4.8);
  assert.equal(p2.badge, "Top Rated");

  console.log("product spec fields integration passed");
};

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
