// ==========================================
// 1. 시중 완제품 데이터베이스 (Market Product DB)
// ==========================================
const MARKET_PRODUCTS = {
    shin_ramen: {
        name: "농심 신라면 (120g봉지)",
        totalWeight: 120,
        retailPrice: 1000,
        ingredients: [
            { name: "소맥분 (밀가루 프리셋)", ratio: 62, pricePerKg: 1350, carbs: 76.0, sugars: 0.3, fiber: 2.7, sugarAlcohol: 0, fat: 1.5, satFat: 0.2, protein: 12.0, sodium: 2, alcohol: 0, isErythritol: false, isOligosaccharide: false },
            { name: "정제 팜유 (유지 프리셋)", ratio: 18, pricePerKg: 1800, carbs: 0, sugars: 0, fiber: 0, sugarAlcohol: 0, fat: 99.8, satFat: 49.3, protein: 0, sodium: 0, alcohol: 0, isErythritol: false, isOligosaccharide: false },
            { name: "감자전분 (전분 프리셋)", ratio: 10, pricePerKg: 2200, carbs: 80.0, sugars: 0.1, fiber: 0.5, sugarAlcohol: 0, fat: 0.1, satFat: 0, protein: 0.1, sodium: 5, alcohol: 0, isErythritol: false, isOligosaccharide: false },
            { name: "라면스프 및 건더기믹스", ratio: 10, pricePerKg: 4800, carbs: 30.0, sugars: 15.0, fiber: 10.0, sugarAlcohol: 0, fat: 5.0, satFat: 0.5, protein: 10.0, sodium: 17500, alcohol: 0, isErythritol: false, isOligosaccharide: false }
        ]
    },
    chocopie: {
        name: "오리온 초코파이 情 (1봉지 39g)",
        totalWeight: 39,
        retailPrice: 450,
        ingredients: [
            { name: "백설탕", ratio: 28, pricePerKg: 1700, carbs: 100.0, sugars: 100.0, fiber: 0, sugarAlcohol: 0, fat: 0, satFat: 0, protein: 0, sodium: 0, alcohol: 0, isErythritol: false, isOligosaccharide: false },
            { name: "밀가루 (소맥분)", ratio: 26, pricePerKg: 1350, carbs: 76.0, sugars: 0.3, fiber: 2.7, sugarAlcohol: 0, fat: 1.5, satFat: 0.2, protein: 12.0, sodium: 2, alcohol: 0, isErythritol: false, isOligosaccharide: false },
            { name: "물엿", ratio: 16, pricePerKg: 2200, carbs: 75.0, sugars: 50.0, fiber: 0, sugarAlcohol: 0, fat: 0, satFat: 0, protein: 0, sodium: 5, alcohol: 0, isErythritol: false, isOligosaccharide: false },
            { name: "가공 버터/유지류", ratio: 15, pricePerKg: 9500, carbs: 0.1, sugars: 0.1, fiber: 0, sugarAlcohol: 0, fat: 81.0, satFat: 51.3, protein: 0.8, sodium: 10, alcohol: 0, isErythritol: false, isOligosaccharide: false },
            { name: "쇼트닝", ratio: 10, pricePerKg: 3500, carbs: 0, sugars: 0, fiber: 0, sugarAlcohol: 0, fat: 99.8, satFat: 50.0, protein: 0, sodium: 0, alcohol: 0, isErythritol: false, isOligosaccharide: false },
            { name: "카카오매스 및 코코아파우더", ratio: 5, pricePerKg: 19500, carbs: 40.0, sugars: 35.0, fiber: 8.0, sugarAlcohol: 0, fat: 31.0, satFat: 19.0, protein: 6.0, sodium: 10, alcohol: 0, isErythritol: false, isOligosaccharide: false }
        ]
    },
    honey_butter: {
        name: "해태 허니버터칩 (60g봉지)",
        totalWeight: 60,
        retailPrice: 1500,
        ingredients: [
            { name: "국산 생감자", ratio: 85, pricePerKg: 1800, carbs: 17.0, sugars: 1.0, fiber: 2.2, sugarAlcohol: 0, fat: 0.1, satFat: 0, protein: 2.0, sodium: 5, alcohol: 0, isErythritol: false, isOligosaccharide: false },
            { name: "혼합식용유 (팜올레인유 등)", ratio: 12, pricePerKg: 2000, carbs: 0, sugars: 0, fiber: 0, sugarAlcohol: 0, fat: 99.8, satFat: 42.0, protein: 0, sodium: 0, alcohol: 0, isErythritol: false, isOligosaccharide: false },
            { name: "허니버터맛 시즈닝 (벌꿀/버터 포함)", ratio: 3, pricePerKg: 12000, carbs: 70.0, sugars: 40.0, fiber: 1.5, sugarAlcohol: 0, fat: 15.0, satFat: 8.0, protein: 5.0, sodium: 4500, alcohol: 0, isErythritol: false, isOligosaccharide: false }
        ]
    },
    coke_zero: {
        name: "코카콜라 제로 (350ml캔)",
        totalWeight: 350,
        retailPrice: 1300,
        ingredients: [
            { name: "정제수 (물)", ratio: 98.6, pricePerKg: 100, carbs: 0, sugars: 0, fiber: 0, sugarAlcohol: 0, fat: 0, satFat: 0, protein: 0, sodium: 0.5, alcohol: 0, isErythritol: false, isOligosaccharide: false },
            { name: "대체당 감미료 (에리스리톨/수크랄로스)", ratio: 1.2, pricePerKg: 9500, carbs: 100.0, sugars: 0, fiber: 0, sugarAlcohol: 100.0, fat: 0, satFat: 0, protein: 0, sodium: 0, alcohol: 0, isErythritol: true, isOligosaccharide: false },
            { name: "탄산가스 및 캐러멜색소/인산믹스", ratio: 0.2, pricePerKg: 2800, carbs: 0, sugars: 0, fiber: 0, sugarAlcohol: 0, fat: 0, satFat: 0, protein: 0, sodium: 5000, alcohol: 0, isErythritol: false, isOligosaccharide: false }
        ]
    },
    cass_beer: {
        name: "OB 카스 프레시 맥주 (500ml캔)",
        totalWeight: 500,
        retailPrice: 2000,
        ingredients: [
            { name: "정제수 (맥주 제조용 물)", ratio: 90.5, pricePerKg: 100, carbs: 0, sugars: 0, fiber: 0, sugarAlcohol: 0, fat: 0, satFat: 0, protein: 0, sodium: 0.2, alcohol: 0, isErythritol: false, isOligosaccharide: false },
            { name: "수입 맥아 (보리 malt)", ratio: 5.0, pricePerKg: 2800, carbs: 80.0, sugars: 3.0, fiber: 5.0, sugarAlcohol: 0, fat: 1.0, satFat: 0, protein: 10.0, sodium: 5, alcohol: 0, isErythritol: false, isOligosaccharide: false },
            { name: "에탄올 발효 알코올 (주정 기준)", ratio: 4.5, pricePerKg: 4500, carbs: 0, sugars: 0, fiber: 0, sugarAlcohol: 0, fat: 0, satFat: 0, protein: 0, sodium: 0, alcohol: 100.0, isErythritol: false, isOligosaccharide: false }
        ]
    }
};

// ==========================================
// 2. 상태 관리 (State)
// ==========================================
let activeCharts = {
    costShare: null
};
let selectedProductKey = "";

// ==========================================
// 3. 초기 로딩 및 전역 설정
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
    setupEventListeners();
});

function setupEventListeners() {
    // 완제품 드롭다운 변경 감지
    document.getElementById("market-product-select").addEventListener("change", (e) => {
        handleProductSelect(e.target.value);
    });

    // 계산 버튼 이벤트
    document.getElementById("btn-calculate").addEventListener("click", calculateAll);

    // 탭 전환
    const tabBtns = document.querySelectorAll(".tab-btn");
    tabBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            tabBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            
            const tabId = btn.getAttribute("data-tab");
            document.querySelectorAll(".tab-content").forEach(tc => tc.classList.remove("active"));
            document.getElementById(tabId).classList.add("active");
        });
    });
}

// ==========================================
// 4. 완제품 데이터 바인딩 및 렌더링
// ==========================================
function handleProductSelect(productKey) {
    selectedProductKey = productKey;
    const tbody = document.getElementById("excel-table-body");
    tbody.innerHTML = ""; // 기존 테이블 초기화

    if (!productKey) {
        // 선택을 지운 경우
        document.getElementById("product-name").value = "";
        document.getElementById("total-weight").value = "";
        document.getElementById("target-price").value = "";
        document.getElementById("result-empty-state").style.display = "flex";
        document.getElementById("results-content").style.display = "none";
        validateRatios();
        return;
    }

    const product = MARKET_PRODUCTS[productKey];
    if (product) {
        // 기본 인풋 바인딩
        document.getElementById("product-name").value = product.name;
        document.getElementById("total-weight").value = product.totalWeight;
        document.getElementById("target-price").value = product.retailPrice;

        // 원재료 일괄 테이블에 행 로딩
        product.ingredients.forEach((ing, index) => {
            const tr = document.createElement("tr");
            const rowId = `row_${index}`;
            tr.id = rowId;

            tr.innerHTML = `
                <td class="name-cell">${ing.name}</td>
                <td><input type="number" step="0.1" class="row-ratio cell-input" value="${ing.ratio}" oninput="validateRatios()"></td>
                <td><input type="number" class="row-price cell-input" value="${ing.pricePerKg}" oninput="markAsCustom('${rowId}')"></td>
                <td><input type="number" step="0.1" class="row-carbs cell-input" value="${ing.carbs}" oninput="markAsCustom('${rowId}')"></td>
                <td><input type="number" step="0.1" class="row-sugars cell-input" value="${ing.sugars}" oninput="markAsCustom('${rowId}')"></td>
                <td><input type="number" step="0.1" class="row-fiber cell-input" value="${ing.fiber}" oninput="markAsCustom('${rowId}')"></td>
                <td><input type="number" step="0.1" class="row-sugaralcohol cell-input" value="${ing.sugarAlcohol}" oninput="markAsCustom('${rowId}')"></td>
                <td><input type="number" step="0.1" class="row-fat cell-input" value="${ing.fat}" oninput="markAsCustom('${rowId}')"></td>
                <td><input type="number" step="0.1" class="row-satfat cell-input" value="${ing.satFat}" oninput="markAsCustom('${rowId}')"></td>
                <td><input type="number" step="0.1" class="row-protein cell-input" value="${ing.protein}" oninput="markAsCustom('${rowId}')"></td>
                <td><input type="number" class="row-sodium cell-input" value="${ing.sodium}" oninput="markAsCustom('${rowId}')"></td>
                <td><input type="number" step="0.1" class="row-alcohol cell-input" value="${ing.alcohol}" oninput="markAsCustom('${rowId}')"></td>
            `;
            tbody.appendChild(tr);
        });

        validateRatios();
    }
}

// 수정 사항 감지 시
window.markAsCustom = (rowId) => {
    const row = document.getElementById(rowId);
    if (!row) return;

    const activeEl = document.activeElement;
    if (activeEl && activeEl.tagName === "INPUT") {
        activeEl.classList.add("custom-modified");
    }
    validateRatios();
};

function validateRatios() {
    const rows = document.querySelectorAll("#excel-table-body tr");
    let totalRatio = 0;

    rows.forEach(row => {
        const ratioVal = parseFloat(row.querySelector(".row-ratio").value) || 0;
        totalRatio += ratioVal;
    });

    const totalWeight = parseFloat(document.getElementById("total-weight").value) || 0;
    
    // UI 요소 갱신
    const ratioText = document.getElementById("total-ratio-percentage");
    const statusText = document.getElementById("ratio-status-text");
    const progressBar = document.getElementById("ratio-progress");
    const calcBtn = document.getElementById("btn-calculate");

    ratioText.textContent = `${totalRatio.toFixed(1)}%`;
    progressBar.style.width = `${Math.min(100, totalRatio)}%`;

    if (Math.abs(totalRatio - 100) < 0.01 && totalWeight > 0 && rows.length > 0) {
        statusText.textContent = "제품 정보가 적재되었습니다. 분석 대기 중.";
        statusText.className = "status-valid";
        progressBar.className = "progress-bar valid";
        calcBtn.removeAttribute("disabled");
    } else {
        if (rows.length === 0) {
            statusText.textContent = "제품을 먼저 선택해 주세요.";
        } else if (totalWeight <= 0) {
            statusText.textContent = "내용량을 알 수 없습니다.";
        } else {
            statusText.textContent = `배합비 합계가 100%여야 계산 가능합니다. (현재 ${totalRatio.toFixed(1)}%)`;
        }
        statusText.className = "status-invalid";
        progressBar.className = "progress-bar";
        calcBtn.setAttribute("disabled", "true");
    }
}

// ==========================================
// 8. 분석 계산 엔진 및 결과 시각화
// ==========================================
function calculateAll() {
    const productName = document.getElementById("product-name").value || "분석 식품";
    const totalWeight = parseFloat(document.getElementById("total-weight").value) || 0;
    const targetPrice = parseFloat(document.getElementById("target-price").value) || 0; // 시중가

    if (totalWeight <= 0) return;

    const rows = document.querySelectorAll("#excel-table-body tr");
    const ingredientsData = [];

    rows.forEach(row => {
        const name = row.querySelector(".name-cell").textContent;
        const ratio = parseFloat(row.querySelector(".row-ratio").value) || 0;
        const pricePerKg = parseFloat(row.querySelector(".row-price").value) || 0;
        const carbs = parseFloat(row.querySelector(".row-carbs").value) || 0;
        const sugars = parseFloat(row.querySelector(".row-sugars").value) || 0;
        const fiber = parseFloat(row.querySelector(".row-fiber").value) || 0;
        const sugarAlcohol = parseFloat(row.querySelector(".row-sugaralcohol").value) || 0;
        const fat = parseFloat(row.querySelector(".row-fat").value) || 0;
        const satFat = parseFloat(row.querySelector(".row-satfat").value) || 0;
        const protein = parseFloat(row.querySelector(".row-protein").value) || 0;
        const sodium = parseFloat(row.querySelector(".row-sodium").value) || 0;
        const alcohol = parseFloat(row.querySelector(".row-alcohol").value) || 0;

        const isErythritol = name.includes("에리스리톨") || name.includes("대체당");
        const isOligosaccharide = name.includes("올리고당");

        ingredientsData.push({
            name,
            ratio,
            pricePerKg,
            carbs,
            sugars,
            fiber,
            sugarAlcohol,
            fat,
            satFat,
            protein,
            sodium,
            alcohol,
            sugarAlcoholCoeff: isErythritol ? 0.0 : 2.4,
            isOligosaccharide
        });
    });

    // 1) 원가 계산
    let totalMaterialCost = 0;
    const costDetails = [];

    ingredientsData.forEach(item => {
        const weight = totalWeight * (item.ratio / 100);
        const pricePerGram = item.pricePerKg / 1000;
        const cost = weight * pricePerGram;
        
        totalMaterialCost += cost;

        costDetails.push({
            name: item.name,
            ratio: item.ratio,
            weight: weight,
            pricePerKg: item.pricePerKg,
            cost: cost,
            mathProcess: `${weight.toFixed(1)}g × ${pricePerGram.toFixed(2)}원/g`
        });
    });

    const packagingCost = totalMaterialCost * 0.10;
    const manufacturingCost = totalMaterialCost * 0.15;
    const totalProductCost = totalMaterialCost + packagingCost + manufacturingCost;

    // 2) 영양성분 누적합산
    let totalCarbs = 0;
    let totalSugars = 0;
    let totalFiber = 0;
    let totalSugarAlcohol = 0;
    let totalFat = 0;
    let totalSatFat = 0;
    let totalProtein = 0;
    let totalSodium = 0;
    let totalAlcoholGrams = 0;
    let oligosaccharideCarbsGrams = 0;

    ingredientsData.forEach(item => {
        const weight = totalWeight * (item.ratio / 100);
        const factor = weight / 100;
        
        totalCarbs += item.carbs * factor;
        totalSugars += item.sugars * factor;
        totalFiber += item.fiber * factor;
        totalSugarAlcohol += item.sugarAlcohol * factor;
        totalFat += item.fat * factor;
        totalSatFat += item.satFat * factor;
        totalProtein += item.protein * factor;
        totalSodium += item.sodium * factor;

        if (item.isOligosaccharide) {
            oligosaccharideCarbsGrams += item.carbs * factor;
        }

        if (item.alcohol > 0) {
            totalAlcoholGrams += (weight * (item.alcohol / 100)) * 0.789;
        }
    });

    // 3) 수정된 애트워터 칼로리 계산
    const netCarbs = Math.max(0, totalCarbs - totalFiber - totalSugarAlcohol - oligosaccharideCarbsGrams);

    const carbCal = netCarbs * 4.0;
    const oligoCal = oligosaccharideCarbsGrams * 2.0;
    const proteinCal = totalProtein * 4.0;
    const fatCal = totalFat * 9.0;
    const fiberCal = totalFiber * 2.0;

    let sugarAlcoholCal = 0;
    ingredientsData.forEach(item => {
        if (item.sugarAlcohol > 0) {
            const weight = totalWeight * (item.ratio / 100);
            const saGrams = item.sugarAlcohol * (weight / 100);
            sugarAlcoholCal += saGrams * item.sugarAlcoholCoeff;
        }
    });

    const alcoholCal = totalAlcoholGrams * 7.0;
    const totalCalories = carbCal + oligoCal + proteinCal + fatCal + fiberCal + sugarAlcoholCal + alcoholCal;

    // 4) 영양밀도점수 (NDS) 계산
    const pctProtein = (totalProtein / 55) * 100;
    const pctFiber = (totalFiber / 25) * 100;
    const pctSugar = (totalSugars / 100) * 100;
    const pctSatFat = (totalSatFat / 15) * 100;
    const pctSodium = (totalSodium / 2000) * 100;

    let ndScore = 65;
    ndScore += (pctProtein * 0.15) + (pctFiber * 0.25);
    ndScore -= (pctSugar * 0.2) + (pctSatFat * 0.25) + (pctSodium * 0.15);
    ndScore = Math.max(0, Math.min(100, Math.round(ndScore)));

    let densityGrade = "";
    let densityDesc = "";
    let gradeColor = "";

    if (ndScore >= 80) {
        densityGrade = "우수 (A등급) - 고영양밀도 식품";
        densityDesc = "에너지 대비 필수 영양소(단백질, 식이섬유)가 매우 풍부하며, 위해 우려 성분이 적은 가공식품입니다.";
        gradeColor = "var(--primary-color)";
    } else if (ndScore >= 60) {
        densityGrade = "보통 (B등급) - 균형 잡힌 식품";
        densityDesc = "영양 성분이 균형 있게 포함되어 있습니다. 간식이나 식사용으로 양호한 편입니다.";
        gradeColor = "var(--secondary-color)";
    } else if (ndScore >= 40) {
        densityGrade = "주의 (C등급) - 과다섭취 주의";
        densityDesc = "당류 또는 포화지방, 나트륨 비율이 상대적으로 매우 높아 잦은 섭취 시 영양 불균형을 부릅니다.";
        gradeColor = "var(--color-gold)";
    } else {
        densityGrade = "경고 (D등급) - 빈 칼로리 (Empty Calories)";
        densityDesc = "단백질과 유익 섬유질 등의 영양소는 없으며, 단순 당과 고농도 포화지방에 의한 고열량만 제공합니다.";
        gradeColor = "var(--color-rose)";
    }

    // 5) UI 데이터 바인딩
    document.getElementById("result-empty-state").style.display = "none";
    document.getElementById("results-content").style.display = "block";

    // 대시보드 요약
    document.getElementById("summary-total-cost").textContent = `${Math.round(totalProductCost).toLocaleString()}원`;
    document.getElementById("summary-total-calories").textContent = `${Math.round(totalCalories).toLocaleString()} kcal`;
    document.getElementById("summary-calories-serving").textContent = `총 내용량 (${totalWeight}g) 기준`;

    // 원가 계산 상세 테이블 채우기
    const tbody = document.getElementById("cost-detail-tbody");
    tbody.innerHTML = "";
    costDetails.forEach(item => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td><strong>${item.name}</strong></td>
            <td class="text-right">${item.ratio.toFixed(1)}%</td>
            <td class="text-right">${item.weight.toFixed(1)}g</td>
            <td class="text-right">${item.pricePerKg.toLocaleString()}원/kg</td>
            <td class="text-right"><strong>${Math.round(item.cost).toLocaleString()}원</strong></td>
            <td><span class="math-expr">${item.mathProcess}</span></td>
        `;
        tbody.appendChild(tr);
    });

    const trPack = document.createElement("tr");
    trPack.className = "sub-calc-row";
    trPack.innerHTML = `
        <td colspan="4">포장재 비용 (원재료비의 10%)</td>
        <td class="text-right"><strong>${Math.round(packagingCost).toLocaleString()}원</strong></td>
        <td><span class="math-expr">${Math.round(totalMaterialCost).toLocaleString()}원 × 10%</span></td>
    `;
    tbody.appendChild(trPack);

    const trManufacture = document.createElement("tr");
    trManufacture.className = "sub-calc-row";
    trManufacture.innerHTML = `
        <td colspan="4">가공 및 제조 경비 (원재료비의 15%)</td>
        <td class="text-right"><strong>${Math.round(manufacturingCost).toLocaleString()}원</strong></td>
        <td><span class="math-expr">${Math.round(totalMaterialCost).toLocaleString()}원 × 15%</span></td>
    `;
    tbody.appendChild(trManufacture);

    // 완제품 마진 및 유통구조 제안 카드 생성
    const marginGrid = document.getElementById("margin-suggestions-grid");
    marginGrid.innerHTML = "";

    // 1. 실제 완제품 마진 분석 (실제 판매가 대비 마진액)
    const productActualProfit = targetPrice - totalProductCost;
    const productActualMarginRate = targetPrice > 0 ? (productActualProfit / targetPrice) * 100 : 0;
    
    const cardActual = document.createElement("div");
    cardActual.className = "margin-card";
    cardActual.style.gridColumn = "span 2";
    cardActual.style.borderColor = "var(--secondary-color)";
    cardActual.style.background = "rgba(6, 182, 212, 0.05)";
    cardActual.innerHTML = `
        <div class="pct" style="color: var(--secondary-color);">실제 시중 판매 유통구조 분석</div>
        <div class="price">소비자가: ${targetPrice.toLocaleString()}원</div>
        <div class="profit" style="font-size: 0.95rem; margin-top: 4px; color: var(--text-primary);">
            공장 출고원가: <strong>${Math.round(totalProductCost).toLocaleString()}원</strong> (비율 ${((totalProductCost/targetPrice)*100).toFixed(1)}%)
        </div>
        <div class="profit" style="font-size: 0.95rem; color: var(--color-gold);">
            유통 및 판매사 마진액: <strong>${Math.round(productActualProfit).toLocaleString()}원</strong> (마진율 ${productActualMarginRate.toFixed(1)}%)
        </div>
    `;
    marginGrid.appendChild(cardActual);

    // 2. 홈메이드 자작 시 마진 구조 제안 (자작품 35% 마진 적용 판매시 가격 제안)
    const suggestedHomemadePrice = totalProductCost / (1 - 0.35);
    const cardHomemade = document.createElement("div");
    cardHomemade.className = "margin-card";
    cardHomemade.innerHTML = `
        <div class="pct">홈메이드 자작시 가격 제안</div>
        <div class="price">${Math.round(suggestedHomemadePrice).toLocaleString()}원</div>
        <div class="profit">35% 마진 기준 (마진액: ${Math.round(suggestedHomemadePrice - totalProductCost).toLocaleString()}원)</div>
    `;
    marginGrid.appendChild(cardHomemade);

    // 영양밀도 게이지 세팅
    document.getElementById("density-score").textContent = ndScore;
    document.getElementById("density-grade").textContent = densityGrade;
    document.getElementById("density-grade").style.color = gradeColor;
    document.getElementById("density-desc").textContent = densityDesc;
    
    const rotation = -180 + (ndScore * 1.8);
    document.getElementById("density-gauge-fill").style.transform = `rotate(${rotation}deg)`;

    // 영양소 요약 바 그래프
    const nutBars = document.getElementById("dashboard-nutrient-bars");
    nutBars.innerHTML = `
        <div class="nut-bar-group">
            <div class="nut-bar-label"><span>단백질 (권장대비)</span><span>${pctProtein.toFixed(1)}%</span></div>
            <div class="nut-bar-bg"><div class="nut-bar-fill bg-red" style="width: ${Math.min(100, pctProtein)}%"></div></div>
        </div>
        <div class="nut-bar-group">
            <div class="nut-bar-label"><span>식이섬유 (권장대비)</span><span>${pctFiber.toFixed(1)}%</span></div>
            <div class="nut-bar-bg"><div class="nut-bar-fill bg-green" style="width: ${Math.min(100, pctFiber)}%"></div></div>
        </div>
        <div class="nut-bar-group">
            <div class="nut-bar-label"><span>당류 (권장상한대비)</span><span>${pctSugar.toFixed(1)}%</span></div>
            <div class="nut-bar-bg"><div class="nut-bar-fill bg-orange" style="width: ${Math.min(100, pctSugar)}%"></div></div>
        </div>
    `;

    // 6) 식약처 규격 영양성분표 세팅
    document.getElementById("label-product-name").textContent = productName;
    document.getElementById("label-product-weight").textContent = `총 내용량 ${totalWeight}g`;
    document.getElementById("label-calories-num").textContent = `${Math.round(totalCalories)} kcal`;

    document.getElementById("nut-sodium-val").textContent = `${Math.round(totalSodium).toLocaleString()} mg`;
    document.getElementById("nut-sodium-pct").innerHTML = `<strong>${Math.round(pctSodium)} %</strong>`;

    document.getElementById("nut-carbs-val").textContent = `${totalCarbs.toFixed(1)} g`;
    document.getElementById("nut-carbs-pct").innerHTML = `<strong>${Math.round((totalCarbs / 324) * 100)} %</strong>`;

    document.getElementById("nut-sugars-val").textContent = `${totalSugars.toFixed(1)} g`;
    document.getElementById("nut-sugars-pct").textContent = `${Math.round(pctSugar)} %`;

    document.getElementById("nut-fiber-val").textContent = `${totalFiber.toFixed(1)} g`;
    document.getElementById("nut-fiber-pct").textContent = `${Math.round(pctFiber)} %`;

    document.getElementById("nut-sugaralcohol-val").textContent = `${totalSugarAlcohol.toFixed(1)} g`;

    document.getElementById("nut-fat-val").textContent = `${totalFat.toFixed(1)} g`;
    document.getElementById("nut-fat-pct").innerHTML = `<strong>${Math.round((totalFat / 54) * 100)} %</strong>`;

    document.getElementById("nut-satfat-val").textContent = `${totalSatFat.toFixed(1)} g`;
    document.getElementById("nut-satfat-pct").innerHTML = `<strong>${Math.round(pctSatFat)} %</strong>`;

    document.getElementById("nut-protein-val").textContent = `${totalProtein.toFixed(1)} g`;
    document.getElementById("nut-protein-pct").innerHTML = `<strong>${Math.round(pctProtein)} %</strong>`;

    const alcoholRow = document.getElementById("alcohol-row");
    if (totalAlcoholGrams > 0.05) {
        alcoholRow.style.display = "flex";
        document.getElementById("nut-alcohol-val").textContent = `${totalAlcoholGrams.toFixed(1)} g`;
    } else {
        alcoholRow.style.display = "none";
    }

    // 7) 실시간 칼로리 계산 공식 시각화
    const formulaContainer = document.getElementById("calorie-math-process");
    formulaContainer.innerHTML = "";

    // 1단계 카드
    const step1 = document.createElement("div");
    step1.className = "formula-block";
    step1.innerHTML = `
        <div class="formula-step-title">1단계: 각 에너지원 성분의 최종 질량(g) 추출</div>
        <div class="formula-step-content" style="flex-wrap: wrap; gap: 8px;">
            <span class="term-badge protein">단백질: ${totalProtein.toFixed(1)}g</span>
            <span class="term-badge fat">지방: ${totalFat.toFixed(1)}g</span>
            <span class="term-badge carbs">탄수화물: ${totalCarbs.toFixed(1)}g</span>
            <span class="eq-op">&rarr;</span>
            <span class="term-badge carbs">순수당질: ${netCarbs.toFixed(1)}g</span>
            ${totalFiber > 0 ? `<span class="term-badge fiber">식이섬유: ${totalFiber.toFixed(1)}g</span>` : ''}
            ${totalSugarAlcohol > 0 ? `<span class="term-badge sugaralcohol">당알코올: ${totalSugarAlcohol.toFixed(1)}g</span>` : ''}
            ${oligosaccharideCarbsGrams > 0 ? `<span class="term-badge carbs">올리고당: ${oligosaccharideCarbsGrams.toFixed(1)}g</span>` : ''}
            ${totalAlcoholGrams > 0 ? `<span class="term-badge alcohol">에탄올 알코올: ${totalAlcoholGrams.toFixed(1)}g</span>` : ''}
        </div>
    `;
    formulaContainer.appendChild(step1);

    // 2단계 카드
    const step2 = document.createElement("div");
    step2.className = "formula-block";
    step2.innerHTML = `
        <div class="formula-step-title">2단계: 수정된 애트워터 계수 곱셈 수식 대입</div>
        <div class="formula-step-content" style="flex-wrap: wrap; font-size: 0.82rem; line-height: 1.8;">
            ( <span class="term-badge protein">${totalProtein.toFixed(1)}g × 4kcal</span> ) <span class="eq-op">+</span>
            ( <span class="term-badge fat">${totalFat.toFixed(1)}g × 9kcal</span> ) <span class="eq-op">+</span>
            ( <span class="term-badge carbs">${netCarbs.toFixed(1)}g × 4kcal</span> )
            ${oligosaccharideCarbsGrams > 0 ? `<span class="eq-op">+</span> ( <span class="term-badge carbs">${oligosaccharideCarbsGrams.toFixed(1)}g × 2kcal</span> )` : ''}
            ${totalFiber > 0 ? `<span class="eq-op">+</span> ( <span class="term-badge fiber">${totalFiber.toFixed(1)}g × 2kcal</span> )` : ''}
            ${totalSugarAlcohol > 0 ? `<span class="eq-op">+</span> ( <span class="term-badge sugaralcohol">${totalSugarAlcohol.toFixed(1)}g × 0kcal</span> )` : ''}
            ${totalAlcoholGrams > 0 ? `<span class="eq-op">+</span> ( <span class="term-badge alcohol">${totalAlcoholGrams.toFixed(1)}g × 7kcal</span> )` : ''}
        </div>
    `;
    formulaContainer.appendChild(step2);

    // 3단계 카드
    const step3 = document.createElement("div");
    step3.className = "formula-block";
    step3.innerHTML = `
        <div class="formula-step-title">3단계: 최종 에너지 값 (kcal) 합산</div>
        <div class="formula-step-content" style="flex-wrap: wrap; font-size: 0.88rem;">
            <span class="eq-op">=</span> 
            <span>${proteinCal.toFixed(1)}kcal (단)</span> <span class="eq-op">+</span>
            <span>${fatCal.toFixed(1)}kcal (지)</span> <span class="eq-op">+</span>
            <span>${carbCal.toFixed(1)}kcal (당)</span>
            ${oligosaccharideCarbsGrams > 0 ? `<span class="eq-op">+</span> <span>${oligoCal.toFixed(1)}kcal (올리고)</span>` : ''}
            ${totalFiber > 0 ? `<span class="eq-op">+</span> <span>${fiberCal.toFixed(1)}kcal (식이섬유)</span>` : ''}
            ${totalSugarAlcohol > 0 ? `<span class="eq-op">+</span> <span>${sugarAlcoholCal.toFixed(1)}kcal (감미료)</span>` : ''}
            ${totalAlcoholGrams > 0 ? `<span class="eq-op">+</span> <span>${alcoholCal.toFixed(1)}kcal (알코올)</span>` : ''}
        </div>
        <div class="formula-step-content" style="margin-top: 8px; font-size: 1.15rem; font-weight: 800; color: var(--color-gold);">
            <span class="eq-op">최종 칼로리 =</span> ${Math.round(totalCalories)} kcal
        </div>
    `;
    formulaContainer.appendChild(step3);

    // 8) Chart.js 갱신
    renderCharts(costDetails);
}

function renderCharts(costDetails) {
    const costCtx = document.getElementById("costShareChart").getContext("2d");
    if (activeCharts.costShare) activeCharts.costShare.destroy();

    const costLabels = costDetails.map(d => d.name);
    const costValues = costDetails.map(d => Math.round(d.cost));
    
    const presetColors = [
        '#10b981', '#06b6d4', '#f59e0b', '#8b5cf6', '#f43f5e',
        '#ec4899', '#3b82f6', '#a855f7', '#14b8a6', '#eab308'
    ];

    activeCharts.costShare = new Chart(costCtx, {
        type: 'doughnut',
        data: {
            labels: costLabels,
            datasets: [{
                data: costValues,
                backgroundColor: presetColors.slice(0, costLabels.length),
                borderWidth: 1,
                borderColor: 'rgba(255, 255, 255, 0.1)'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        color: '#94a3b8',
                        font: { family: 'Outfit', size: 11 }
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const val = context.raw || 0;
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const pct = total > 0 ? ((val / total) * 100).toFixed(1) : 0;
                            return ` ${context.label}: ${val.toLocaleString()}원 (${pct}%)`;
                        }
                    }
                }
            },
            cutout: '65%'
        }
    });

    // 대시보드 내 리스트 채우기
    const costListContainer = document.getElementById("dashboard-cost-list");
    costListContainer.innerHTML = "";
    const totalCost = costValues.reduce((a,b)=>a+b, 0);
    costDetails.forEach((d, idx) => {
        const item = document.createElement("div");
        item.className = "cost-summary-item";
        const pct = totalCost > 0 ? ((d.cost / totalCost) * 100).toFixed(1) : 0;
        item.innerHTML = `
            <span>
                <span class="dot" style="background-color: ${presetColors[idx % presetColors.length]}"></span>
                ${d.name} (${d.ratio}%)
            </span>
            <strong>${Math.round(d.cost).toLocaleString()}원 (${pct}%)</strong>
        `;
        costListContainer.appendChild(item);
    });
}
