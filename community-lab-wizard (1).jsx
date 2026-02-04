import React, { useState, useEffect } from 'react';
import { ChevronRight, ChevronLeft, X, Check, Database, Users, Briefcase, ClipboardList, Search, BarChart3, PieChart, TrendingUp, GitCompare, Layers, Grid3X3, Calendar, Building2, MapPin, Target, Wallet, Settings, Download, Save, Share2, Sparkles, Info, ChevronDown, Filter, Zap, LineChart, Table2 } from 'lucide-react';

// ============================================
// COMMUNITY LAB ALLIANCE - WIZARD SYSTEM
// B2B Analytics Configuration Dashboard
// ============================================

const CommunityLabWizard = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isOpen, setIsOpen] = useState(true);
  const [direction, setDirection] = useState('next');
  
  // Wizard State
  const [wizardData, setWizardData] = useState({
    // Modal 0 - Dataset Origin
    datasetOrigin: null,
    // Modal 1 - Analysis Objective
    analysisObjective: null,
    // Modal 2 - Scope
    status: [],
    useTimeRange: false,
    timeRange: 'last90',
    customDateStart: null,
    customDateEnd: null,
    // Modal 3 - Segmentation
    industries: [],
    companySize: [],
    region: { state: null, city: null },
    // Modal 4 - Intent & Needs
    objectives: [],
    serviceCategories: [],
    helpType: null,
    // Modal 5 - Investment
    investmentCapacity: null,
    // Modal 6 - Result Config
    groupBy: 'company',
    topResults: 10,
    metricType: 'count',
  });

  const totalSteps = 5;
  const stepLabels = [
    '¿Qué quieres saber?',
    'Segmentación',
    'Intención',
    'Configuración',
    'Análisis'
  ];

  const updateData = (key, value) => {
    setWizardData(prev => ({ ...prev, [key]: value }));
  };

  const nextStep = () => {
    if (currentStep < totalSteps - 1) {
      setDirection('next');
      setCurrentStep(prev => prev + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setDirection('prev');
      setCurrentStep(prev => prev - 1);
    }
  };

  const goToStep = (step) => {
    if (step <= currentStep) {
      setDirection(step < currentStep ? 'prev' : 'next');
      setCurrentStep(step);
    }
  };

  // Stepper Component
  const Stepper = () => (
    <div className="stepper">
      <div className="stepper-line">
        <div 
          className="stepper-progress" 
          style={{ width: `${(currentStep / (totalSteps - 1)) * 100}%` }}
        />
      </div>
      <div className="stepper-dots">
        {stepLabels.map((label, index) => (
          <button
            key={index}
            className={`stepper-dot ${index === currentStep ? 'active' : ''} ${index < currentStep ? 'completed' : ''}`}
            onClick={() => goToStep(index)}
            disabled={index > currentStep}
          >
            <span className="dot-inner">
              {index < currentStep ? <Check size={12} /> : index + 1}
            </span>
            <span className="dot-label">{label}</span>
          </button>
        ))}
      </div>
    </div>
  );

  // Tooltip Component
  const Tooltip = ({ children, text }) => (
    <div className="tooltip-wrapper">
      {children}
      <div className="tooltip-content">{text}</div>
    </div>
  );

  // Card Selection Component
  const SelectionCard = ({ icon: Icon, title, description, selected, onClick, disabled }) => (
    <button
      className={`selection-card ${selected ? 'selected' : ''} ${disabled ? 'disabled' : ''}`}
      onClick={onClick}
      disabled={disabled}
    >
      <div className="card-icon">
        <Icon size={24} />
      </div>
      <div className="card-content">
        <h4>{title}</h4>
        <p>{description}</p>
      </div>
      {selected && (
        <div className="card-check">
          <Check size={16} />
        </div>
      )}
    </button>
  );

  // Dropdown Component
  const Dropdown = ({ label, options, value, onChange, placeholder, multi = false, maxSelections = null }) => {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    
    const handleSelect = (option) => {
      if (multi) {
        const currentValues = value || [];
        if (currentValues.includes(option)) {
          onChange(currentValues.filter(v => v !== option));
        } else if (!maxSelections || currentValues.length < maxSelections) {
          onChange([...currentValues, option]);
        }
      } else {
        onChange(option);
        setIsDropdownOpen(false);
      }
    };

    const displayValue = multi 
      ? (value?.length ? `${value.length} seleccionados` : placeholder)
      : (value || placeholder);

    return (
      <div className="dropdown-container">
        {label && <label className="dropdown-label">{label}</label>}
        <button 
          className="dropdown-trigger"
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
        >
          <span>{displayValue}</span>
          <ChevronDown size={18} className={isDropdownOpen ? 'rotated' : ''} />
        </button>
        {isDropdownOpen && (
          <div className="dropdown-menu">
            {multi && maxSelections && (
              <div className="dropdown-counter">
                {value?.length || 0} / {maxSelections} seleccionados
              </div>
            )}
            {options.map((option, idx) => (
              <button
                key={idx}
                className={`dropdown-item ${multi ? (value?.includes(option) ? 'selected' : '') : (value === option ? 'selected' : '')}`}
                onClick={() => handleSelect(option)}
                disabled={multi && maxSelections && value?.length >= maxSelections && !value?.includes(option)}
              >
                {multi && (
                  <span className="checkbox-indicator">
                    {value?.includes(option) && <Check size={12} />}
                  </span>
                )}
                {option}
              </button>
            ))}
          </div>
        )}
      </div>
    );
  };

  // Checkbox Group Component
  const CheckboxGroup = ({ options, values, onChange, maxSelections = null }) => {
    const handleToggle = (option) => {
      if (values.includes(option)) {
        onChange(values.filter(v => v !== option));
      } else if (!maxSelections || values.length < maxSelections) {
        onChange([...values, option]);
      }
    };

    return (
      <div className="checkbox-group">
        {maxSelections && (
          <div className="selection-counter">
            <span>{values.length}</span> / {maxSelections} seleccionados
          </div>
        )}
        {options.map((option, idx) => (
          <label 
            key={idx} 
            className={`checkbox-item ${values.includes(option) ? 'checked' : ''} ${maxSelections && values.length >= maxSelections && !values.includes(option) ? 'disabled' : ''}`}
          >
            <input
              type="checkbox"
              checked={values.includes(option)}
              onChange={() => handleToggle(option)}
              disabled={maxSelections && values.length >= maxSelections && !values.includes(option)}
            />
            <span className="checkbox-box">
              {values.includes(option) && <Check size={12} />}
            </span>
            <span className="checkbox-label">{option}</span>
          </label>
        ))}
      </div>
    );
  };

  // Radio Group Component
  const RadioGroup = ({ options, value, onChange, name }) => (
    <div className="radio-group">
      {options.map((option, idx) => (
        <label key={idx} className={`radio-item ${value === option.value ? 'checked' : ''}`}>
          <input
            type="radio"
            name={name}
            value={option.value}
            checked={value === option.value}
            onChange={() => onChange(option.value)}
          />
          <span className="radio-dot" />
          <span className="radio-label">{option.label}</span>
        </label>
      ))}
    </div>
  );

  // ============================================
  // MODAL 0 - ¿Qué quieres saber? (Origen + Objetivo)
  // ============================================
  const Modal0WhatToKnow = () => {
    const datasets = [
      { id: 'projects', icon: Briefcase, title: 'Proyectos', description: 'Proyectos activos, completados y en desarrollo' },
      { id: 'providers', icon: Users, title: 'Proveedores', description: 'Red de proveedores y sus capacidades' },
      { id: 'clients', icon: Building2, title: 'Clientes', description: 'Base de clientes' },
      { id: 'prediagnostics', icon: ClipboardList, title: 'Pre-diagnósticos', description: 'Evaluaciones preliminares' },
      { id: 'advanced', icon: Search, title: 'Diagnóstico Avanzado', description: 'Datos enriquecidos' },
    ];

    const objectives = [
      { id: 'ranking', icon: BarChart3, title: 'Ranking de necesidades', description: 'Identifica las necesidades más frecuentes', result: 'Gráfica de barras + Tabla' },
      { id: 'segments', icon: PieChart, title: 'Segmentos de necesidades', description: 'Agrupa necesidades similares en clusters', result: 'Gráfica circular + Clusters' },
      { id: 'gaps', icon: Layers, title: 'Brechas de servicios', description: 'Detecta demanda no cubierta', result: 'Mapa de calor + Tabla' },
      { id: 'comparison', icon: GitCompare, title: 'Comparación (A vs B)', description: 'Compara dos segmentos o periodos', result: 'Gráfica comparativa' },
      { id: 'trend', icon: TrendingUp, title: 'Tendencia', description: 'Analiza cambios en el tiempo', result: 'Gráfica de líneas' },
      { id: 'custom', icon: Grid3X3, title: 'Personalizado (X por Y)', description: 'Crea tu propia matriz de análisis', result: 'Matriz personalizada' },
    ];

    return (
      <div className="modal-content">
        <div className="modal-header">
          <div className="header-icon">
            <Target size={28} />
          </div>
          <div>
            <h2>¿Qué quieres saber?</h2>
            <p>Selecciona el origen de datos y el tipo de análisis</p>
          </div>
        </div>

        <div className="what-to-know-sections">
          {/* Dataset Origin Section */}
          <div className="section-block">
            <h3>
              <Database size={18} />
              Origen del análisis
            </h3>
            <div className="origin-chips">
              {datasets.map(dataset => (
                <button
                  key={dataset.id}
                  className={`origin-chip ${wizardData.datasetOrigin === dataset.id ? 'selected' : ''}`}
                  onClick={() => updateData('datasetOrigin', dataset.id)}
                >
                  <dataset.icon size={18} />
                  <div className="chip-content">
                    <span className="chip-title">{dataset.title}</span>
                    <span className="chip-desc">{dataset.description}</span>
                  </div>
                  {wizardData.datasetOrigin === dataset.id && (
                    <span className="chip-check"><Check size={14} /></span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Analysis Objective Section */}
          <div className="section-block">
            <h3>
              <BarChart3 size={18} />
              Objetivo del análisis
            </h3>
            <div className="objective-list">
              {objectives.map(obj => (
                <button
                  key={obj.id}
                  className={`objective-item ${wizardData.analysisObjective === obj.id ? 'selected' : ''}`}
                  onClick={() => updateData('analysisObjective', obj.id)}
                >
                  <div className="objective-icon">
                    <obj.icon size={20} />
                  </div>
                  <div className="objective-content">
                    <h4>{obj.title}</h4>
                    <p>{obj.description}</p>
                  </div>
                  <div className="objective-result">
                    <span className="result-badge">{obj.result}</span>
                  </div>
                  {wizardData.analysisObjective === obj.id && (
                    <div className="objective-check">
                      <Check size={14} />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  // ============================================
  // MODAL 2 - Segmentation (merged with Scope)
  // ============================================
  const Modal2Segmentation = () => {
    const showStatus = wizardData.datasetOrigin === 'projects';
    const statusOptions = ['Propuestas', 'Publicados', 'En proceso', 'Terminados', 'Cancelados'];
    const timeRanges = [
      { value: 'last30', label: 'Últimos 30 días' },
      { value: 'last90', label: 'Últimos 90 días' },
      { value: 'last180', label: 'Últimos 180 días' },
      { value: 'custom', label: 'Personalizado' },
    ];

    const industries = [
      'Aerospace', 'Automotive', 'Semiconductors', 'Circuit Boards Assembly',
      'Medical Devices', 'Industrial Automation', 'Logistics, freight and transport',
      'Agriculture industry', 'Food & Beverages', 'Health Services', 'Pharmacy',
      'Beauty and personal care', 'Mining & Extraction', 'Metallurgy', 'Metal mechanic',
      'E-commerce', 'Digital marketing & branding', 'ClimateTech & Sustainability',
      'Construction & Infrastructure', 'Entrepreneurship & Innovation', 'Retail',
      'Politics & Public Policy', 'Education & STEM', 'Safety, Security & Defense',
      'TI', 'Software and Tech Development', 'Artificial Intelligence and Big Data',
      'Process automation', 'Tourism and hospitality', 'Cultural Heritage Preservation',
      'Creative Industry & arts', 'Livestock & fishing', 'Oil and gas',
      'Toys and Entertainment', 'Textile', 'Plastics and Polymers',
      'Banking and Financial Services', 'Insurance and Reinsurance',
      'Non-Profit Organizations (NGOs)', 'Biotechnology and Life Sciences'
    ];

    const companySizes = [
      { id: 'micro', label: 'Microempresa', description: 'Hasta 4 millones MXN y 10 empleados' },
      { id: 'small', label: 'Pequeña Empresa', description: 'Hasta 100 millones MXN y 50 empleados' },
      { id: 'medium', label: 'Empresa Mediana', description: 'Hasta 250 millones MXN y 250 empleados' },
      { id: 'large', label: 'Empresa Grande', description: 'Más de 250 millones MXN y más de 250 empleados' },
    ];

    const states = ['Aguascalientes', 'Baja California', 'Chihuahua', 'CDMX', 'Jalisco', 'Nuevo León', 'Querétaro', 'Estado de México'];

    return (
      <div className="modal-content">
        <div className="modal-header">
          <div className="header-icon">
            <Layers size={28} />
          </div>
          <div>
            <h2>Segmentación</h2>
            <p>Define los filtros y dimensiones para tu análisis</p>
          </div>
        </div>

        <div className="segmentation-full">
          {/* Row 1: Status and Time Range */}
          <div className="segment-row">
            {showStatus && (
              <div className="segment-card">
                <div className="segment-header">
                  <ClipboardList size={18} />
                  <h4>Estatus del proyecto</h4>
                </div>
                <CheckboxGroup
                  options={statusOptions}
                  values={wizardData.status}
                  onChange={(val) => updateData('status', val)}
                />
              </div>
            )}

            <div className="segment-card">
              <div className="section-header-toggle">
                <div className="segment-header" style={{ marginBottom: 0 }}>
                  <Calendar size={18} />
                  <h4>Rango temporal</h4>
                </div>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={wizardData.useTimeRange}
                    onChange={(e) => updateData('useTimeRange', e.target.checked)}
                  />
                  <span className="toggle-slider"></span>
                  <span className="toggle-label">{wizardData.useTimeRange ? 'Activado' : 'Desactivado'}</span>
                </label>
              </div>
              
              {wizardData.useTimeRange && (
                <>
                  <RadioGroup
                    options={timeRanges}
                    value={wizardData.timeRange}
                    onChange={(val) => updateData('timeRange', val)}
                    name="timeRange"
                  />
                  
                  {wizardData.timeRange === 'custom' && (
                    <div className="date-picker-row">
                      <div className="date-input">
                        <label>Desde</label>
                        <input 
                          type="date" 
                          value={wizardData.customDateStart || ''}
                          onChange={(e) => updateData('customDateStart', e.target.value)}
                        />
                      </div>
                      <div className="date-input">
                        <label>Hasta</label>
                        <input 
                          type="date"
                          value={wizardData.customDateEnd || ''}
                          onChange={(e) => updateData('customDateEnd', e.target.value)}
                        />
                      </div>
                    </div>
                  )}
                </>
              )}
              
              {!wizardData.useTimeRange && (
                <p className="section-disabled-note">Se analizarán todos los registros sin filtro de tiempo</p>
              )}
            </div>
          </div>

          {/* Row 2: Industry and Company Size */}
          <div className="segment-row">
            <div className="segment-card">
              <div className="segment-header">
                <Building2 size={18} />
                <h4>Industria</h4>
                <Tooltip text="Selecciona hasta 3 industrias para filtrar">
                  <Info size={14} />
                </Tooltip>
              </div>
              <Dropdown
                options={industries}
                value={wizardData.industries}
                onChange={(val) => updateData('industries', val)}
                placeholder="Seleccionar industrias..."
                multi={true}
                maxSelections={3}
              />
            </div>

            <div className="segment-card">
              <div className="segment-header">
                <Users size={18} />
                <h4>Tamaño de empresa</h4>
              </div>
              <div className="company-size-list">
                {companySizes.map((size, idx) => (
                  <button
                    key={idx}
                    className={`company-size-item ${wizardData.companySize.includes(size.id) ? 'active' : ''}`}
                    onClick={() => {
                      const current = wizardData.companySize;
                      if (current.includes(size.id)) {
                        updateData('companySize', current.filter(s => s !== size.id));
                      } else {
                        updateData('companySize', [...current, size.id]);
                      }
                    }}
                  >
                    <span className="size-checkbox">
                      {wizardData.companySize.includes(size.id) && <Check size={12} />}
                    </span>
                    <div className="size-info">
                      <span className="size-label">{size.label}</span>
                      <span className="size-description">{size.description}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Row 3: Region */}
          <div className="segment-row single">
            <div className="segment-card">
              <div className="segment-header">
                <MapPin size={18} />
                <h4>Región</h4>
              </div>
              <div className="region-dropdowns">
                <Dropdown
                  label="Estado"
                  options={states}
                  value={wizardData.region.state}
                  onChange={(val) => updateData('region', { ...wizardData.region, state: val })}
                  placeholder="Seleccionar estado..."
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // ============================================
  // MODAL 4 - Intent, Needs & Investment (Merged)
  // ============================================
  const Modal4IntentNeeds = () => {
    const objectives = [
      'Quiero incrementar mis ventas',
      'Quiero automatizar mis procesos',
      'Quiero mejorar y bajar el costo de mi operación',
      'Quiero mejorar la satisfacción de mis clientes',
      'Quiero expandir mis operaciones',
      'Quiero implementar nuevas tecnologías',
      'Quiero desarrollar un producto o un servicio',
      'Quiero generar información de mi negocio/proyecto',
      'Quiero capacitarme',
    ];

    const serviceCategories = [
      'Desarrollo de Software', 'Investigación, Data e Inteligencia', 'UX/UI',
      'Digitalización de procesos', 'Optimización de procesos', 'Capacitación y formación',
      'Consultoría Legal', 'Consultoría Financiera y Contable', 'Consultoría de Ventas',
      'Consultoría Científica', 'Marketing Digital', 'Branding y Diseño',
      'Diseño y desarrollo de maquinaria', 'Automatización Industrial',
      'Prototipado y diseño de producto', 'Desarrollo de producto',
    ];

    const helpTypes = [
      'Taller / Capacitación',
      'Mentoría / Consultoría',
      'Implementación / Automatización',
    ];

    const investmentOptions = [
      { value: 'none', label: 'No estoy dispuesto a invertir' },
      { value: 'unknown', label: 'Estamos abiertos a invertir pero no sabemos cuánto' },
      { value: '1-2', label: 'Sí, entre el 1% y 2% de mis utilidades' },
      { value: '2-4', label: 'Sí, entre el 2% y 4% de mis utilidades' },
      { value: '5+', label: 'Sí, más del 5% de mis utilidades' },
    ];

    return (
      <div className="modal-content">
        <div className="modal-header">
          <div className="header-icon">
            <Zap size={28} />
          </div>
          <div>
            <h2>Intención y Necesidades</h2>
            <p>Define los objetivos, tipos de servicio e inversión a analizar</p>
          </div>
        </div>

        <div className="intent-sections">
          <div className="intent-row">
            <div className="intent-section-half">
              <h3>Objetivos principales <span className="max-badge">máx. 3</span></h3>
              <Dropdown
                options={objectives}
                value={wizardData.objectives}
                onChange={(val) => updateData('objectives', val)}
                placeholder="Seleccionar objetivos..."
                multi={true}
                maxSelections={3}
              />
            </div>

            <div className="intent-section-half">
              <h3>Categorías de servicios</h3>
              <Dropdown
                options={serviceCategories}
                value={wizardData.serviceCategories}
                onChange={(val) => updateData('serviceCategories', val)}
                placeholder="Seleccionar categorías..."
                multi={true}
              />
            </div>
          </div>

          <div className="intent-row">
            <div className="intent-section-half">
              <h3>Tipo de ayuda buscada</h3>
              <Dropdown
                options={helpTypes}
                value={wizardData.helpType}
                onChange={(val) => updateData('helpType', val)}
                placeholder="Seleccionar tipo de ayuda..."
              />
            </div>

            <div className="intent-section-half">
              <h3>Capacidad de inversión</h3>
              <Dropdown
                options={investmentOptions.map(opt => opt.label)}
                value={investmentOptions.find(opt => opt.value === wizardData.investmentCapacity)?.label || null}
                onChange={(val) => {
                  const selected = investmentOptions.find(opt => opt.label === val);
                  updateData('investmentCapacity', selected?.value || null);
                }}
                placeholder="Seleccionar capacidad..."
              />
            </div>
          </div>
        </div>
      </div>
    );
  };

  // ============================================
  // MODAL 5 - Result Configuration (was Modal 6)
  // ============================================
  const Modal6Configuration = () => {
    const groupByOptions = [
      { value: 'company', label: 'Empresa' },
      { value: 'project', label: 'Proyecto' },
      { value: 'need', label: 'Necesidad' },
    ];

    const topOptions = [
      { value: 5, label: 'Top 5' },
      { value: 10, label: 'Top 10' },
      { value: 20, label: 'Top 20' },
    ];

    const metricOptions = [
      { value: 'count', label: 'Conteo', icon: '#' },
      { value: 'percentage', label: 'Porcentaje', icon: '%' },
      { value: 'average', label: 'Promedio', icon: 'x̄' },
    ];

    return (
      <div className="modal-content">
        <div className="modal-header">
          <div className="header-icon">
            <Settings size={28} />
          </div>
          <div>
            <h2>Configuración del Resultado</h2>
            <p>Personaliza cómo se presentarán los datos</p>
          </div>
          <span className="optional-badge">Opcional</span>
        </div>

        <div className="config-grid">
          <div className="config-card">
            <h4>Agrupar por</h4>
            <div className="config-options">
              {groupByOptions.map((opt, idx) => (
                <button
                  key={idx}
                  className={`config-btn ${wizardData.groupBy === opt.value ? 'active' : ''}`}
                  onClick={() => updateData('groupBy', opt.value)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="config-card">
            <h4>Top resultados</h4>
            <div className="config-options">
              {topOptions.map((opt, idx) => (
                <button
                  key={idx}
                  className={`config-btn ${wizardData.topResults === opt.value ? 'active' : ''}`}
                  onClick={() => updateData('topResults', opt.value)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="config-card full-width">
            <h4>Tipo de métrica</h4>
            <div className="metric-options">
              {metricOptions.map((opt, idx) => (
                <button
                  key={idx}
                  className={`metric-btn ${wizardData.metricType === opt.value ? 'active' : ''}`}
                  onClick={() => updateData('metricType', opt.value)}
                >
                  <span className="metric-icon">{opt.icon}</span>
                  <span className="metric-label">{opt.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  // ============================================
  // MODAL 7 - Results
  // ============================================
  const Modal7Results = () => {
    // Sample data for demonstration
    const chartData = [
      { name: 'Automatización', value: 89 },
      { name: 'Desarrollo Software', value: 76 },
      { name: 'Consultoría', value: 64 },
      { name: 'Marketing Digital', value: 52 },
      { name: 'Capacitación', value: 41 },
    ];

    const maxValue = Math.max(...chartData.map(d => d.value));

    const insights = [
      { icon: '📈', text: 'La automatización de procesos representa el 34% de las necesidades identificadas' },
      { icon: '🎯', text: 'El 67% de empresas medianas buscan soluciones de desarrollo de software' },
      { icon: '💡', text: 'Se detectó una brecha de 23% en servicios de consultoría científica' },
    ];

    const tableData = [
      { rank: 1, need: 'Automatización Industrial', count: 245, percentage: '34%', trend: '+12%' },
      { rank: 2, need: 'Desarrollo de Software', count: 198, percentage: '27%', trend: '+8%' },
      { rank: 3, need: 'Consultoría Financiera', count: 156, percentage: '21%', trend: '+3%' },
      { rank: 4, need: 'Marketing Digital', count: 89, percentage: '12%', trend: '-2%' },
      { rank: 5, need: 'Capacitación Técnica', count: 42, percentage: '6%', trend: '+5%' },
    ];

    return (
      <div className="modal-content results-modal">
        <div className="modal-header">
          <div className="header-icon success">
            <Sparkles size={28} />
          </div>
          <div>
            <h2>Análisis</h2>
            <p>Ranking de necesidades • {wizardData.datasetOrigin === 'projects' ? 'Proyectos' : 'Dataset'} • {wizardData.useTimeRange ? 'Últimos 90 días' : 'Todos los registros'}</p>
          </div>
        </div>

        <div className="results-grid">
          {/* Main Chart */}
          <div className="results-chart">
            <div className="chart-header">
              <h4><BarChart3 size={16} /> Distribución de Necesidades</h4>
            </div>
            <div className="bar-chart">
              {chartData.map((item, idx) => (
                <div key={idx} className="bar-row">
                  <span className="bar-label">{item.name}</span>
                  <div className="bar-container">
                    <div 
                      className="bar-fill" 
                      style={{ 
                        width: `${(item.value / maxValue) * 100}%`,
                        animationDelay: `${idx * 0.1}s`
                      }}
                    />
                  </div>
                  <span className="bar-value">{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Insights */}
          <div className="results-insights">
            <div className="insights-header">
              <h4><Sparkles size={16} /> Insights Automáticos</h4>
            </div>
            <div className="insights-list">
              {insights.map((insight, idx) => (
                <div key={idx} className="insight-item">
                  <span className="insight-icon">{insight.icon}</span>
                  <p>{insight.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Data Table */}
          <div className="results-table">
            <div className="table-header">
              <h4><Table2 size={16} /> Tabla Resumen</h4>
            </div>
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Necesidad</th>
                  <th>Conteo</th>
                  <th>%</th>
                  <th>Tendencia</th>
                </tr>
              </thead>
              <tbody>
                {tableData.map((row, idx) => (
                  <tr key={idx}>
                    <td className="rank">{row.rank}</td>
                    <td>{row.need}</td>
                    <td>{row.count}</td>
                    <td>{row.percentage}</td>
                    <td className={row.trend.startsWith('+') ? 'positive' : 'negative'}>
                      {row.trend}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Actions */}
        <div className="results-actions">
          <button className="action-btn primary">
            <Save size={16} />
            Guardar análisis
          </button>
          <button className="action-btn secondary">
            <Download size={16} />
            Exportar resultados
          </button>
          <button className="action-btn secondary">
            <Layers size={16} />
            Crear segmento
          </button>
          <button className="action-btn secondary">
            <Zap size={16} />
            Diagnóstico masivo
          </button>
          <button className="action-btn secondary">
            <Users size={16} />
            Solicitar proveedores
          </button>
        </div>
      </div>
    );
  };

  // Render current step
  const renderStep = () => {
    switch(currentStep) {
      case 0: return <Modal0WhatToKnow />;
      case 1: return <Modal2Segmentation />;
      case 2: return <Modal4IntentNeeds />;
      case 3: return <Modal6Configuration />;
      case 4: return <Modal7Results />;
      default: return null;
    }
  };

  // Check if can proceed
  const canProceed = () => {
    switch(currentStep) {
      case 0: return wizardData.datasetOrigin !== null && wizardData.analysisObjective !== null;
      default: return true;
    }
  };

  if (!isOpen) return (
    <div className="wizard-trigger-container">
      <button className="wizard-trigger" onClick={() => setIsOpen(true)}>
        <BarChart3 size={20} />
        Nuevo Análisis
      </button>
    </div>
  );

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        .wizard-overlay {
          position: fixed;
          inset: 0;
          background: rgba(15, 23, 42, 0.7);
          backdrop-filter: blur(8px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          padding: 20px;
          font-family: 'DM Sans', sans-serif;
        }

        .wizard-modal {
          background: linear-gradient(180deg, #ffffff 0%, #f8fafc 100%);
          border-radius: 24px;
          width: 100%;
          max-width: 900px;
          max-height: 90vh;
          display: flex;
          flex-direction: column;
          box-shadow: 
            0 0 0 1px rgba(0, 0, 0, 0.05),
            0 25px 50px -12px rgba(0, 0, 0, 0.25),
            0 0 100px -20px rgba(59, 130, 246, 0.15);
          animation: modalEnter 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          overflow: hidden;
        }

        @keyframes modalEnter {
          from {
            opacity: 0;
            transform: scale(0.95) translateY(20px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }

        .wizard-top-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 20px 24px;
          border-bottom: 1px solid #e2e8f0;
          background: #ffffff;
        }

        .wizard-brand {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .brand-logo {
          width: 36px;
          height: 36px;
          background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%);
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
        }

        .brand-text h1 {
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 14px;
          font-weight: 700;
          color: #0f172a;
          letter-spacing: -0.02em;
        }

        .brand-text span {
          font-size: 11px;
          color: #64748b;
          font-weight: 500;
        }

        .close-btn {
          width: 36px;
          height: 36px;
          border-radius: 10px;
          border: none;
          background: #f1f5f9;
          color: #64748b;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s;
        }

        .close-btn:hover {
          background: #e2e8f0;
          color: #334155;
        }

        /* Stepper */
        .stepper {
          padding: 24px 32px;
          background: #ffffff;
          border-bottom: 1px solid #e2e8f0;
          position: relative;
        }

        .stepper-line {
          position: absolute;
          top: 42px;
          left: 64px;
          right: 64px;
          height: 2px;
          background: #e2e8f0;
          border-radius: 1px;
        }

        .stepper-progress {
          height: 100%;
          background: linear-gradient(90deg, #3b82f6, #8b5cf6);
          border-radius: 1px;
          transition: width 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .stepper-dots {
          display: flex;
          justify-content: space-between;
          position: relative;
        }

        .stepper-dot {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          background: none;
          border: none;
          cursor: pointer;
          padding: 0;
        }

        .stepper-dot:disabled {
          cursor: not-allowed;
        }

        .dot-inner {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background: #ffffff;
          border: 2px solid #e2e8f0;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 11px;
          font-weight: 600;
          color: #94a3b8;
          transition: all 0.3s;
        }

        .stepper-dot.active .dot-inner {
          background: linear-gradient(135deg, #3b82f6, #8b5cf6);
          border-color: transparent;
          color: white;
          box-shadow: 0 4px 12px rgba(59, 130, 246, 0.4);
        }

        .stepper-dot.completed .dot-inner {
          background: #10b981;
          border-color: transparent;
          color: white;
        }

        .dot-label {
          font-size: 11px;
          font-weight: 500;
          color: #94a3b8;
          transition: color 0.3s;
        }

        .stepper-dot.active .dot-label,
        .stepper-dot.completed .dot-label {
          color: #334155;
        }

        /* Modal Content Area */
        .wizard-body {
          flex: 1;
          overflow-y: auto;
          padding: 32px;
        }

        .modal-content {
          animation: contentSlide 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }

        @keyframes contentSlide {
          from {
            opacity: 0;
            transform: translateX(20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .modal-header {
          display: flex;
          align-items: flex-start;
          gap: 16px;
          margin-bottom: 32px;
        }

        .header-icon {
          width: 56px;
          height: 56px;
          background: linear-gradient(135deg, #eff6ff 0%, #e0e7ff 100%);
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #3b82f6;
          flex-shrink: 0;
        }

        .header-icon.success {
          background: linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%);
          color: #10b981;
        }

        .modal-header h2 {
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 24px;
          font-weight: 700;
          color: #0f172a;
          letter-spacing: -0.02em;
          margin-bottom: 4px;
        }

        .modal-header p {
          font-size: 14px;
          color: #64748b;
        }

        .dimension-counter,
        .optional-badge {
          margin-left: auto;
          padding: 6px 12px;
          background: #f1f5f9;
          border-radius: 8px;
          font-size: 12px;
          font-weight: 600;
          color: #64748b;
        }

        .dimension-counter span {
          color: #3b82f6;
        }

        .dimension-counter span.max {
          color: #ef4444;
        }

        .optional-badge {
          background: #fef3c7;
          color: #d97706;
        }

        /* Cards Grid */
        .cards-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
          gap: 16px;
        }

        /* What to Know Sections */
        .what-to-know-sections {
          display: flex;
          flex-direction: column;
          gap: 28px;
        }

        .section-block h3 {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 14px;
          font-weight: 600;
          color: #334155;
          margin-bottom: 16px;
        }

        .origin-chips {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
          gap: 10px;
        }

        .origin-chip {
          position: relative;
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 14px 16px;
          background: #f8fafc;
          border: 2px solid #e2e8f0;
          border-radius: 12px;
          cursor: pointer;
          text-align: left;
          transition: all 0.2s;
        }

        .origin-chip:hover {
          border-color: #cbd5e1;
          background: #f1f5f9;
        }

        .origin-chip.selected {
          border-color: #3b82f6;
          background: #eff6ff;
        }

        .origin-chip svg:first-child {
          color: #64748b;
          flex-shrink: 0;
        }

        .origin-chip.selected svg:first-child {
          color: #3b82f6;
        }

        .chip-content {
          display: flex;
          flex-direction: column;
          gap: 2px;
          flex: 1;
          min-width: 0;
        }

        .chip-title {
          font-size: 13px;
          font-weight: 600;
          color: #334155;
        }

        .chip-desc {
          font-size: 11px;
          color: #64748b;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .chip-check {
          width: 20px;
          height: 20px;
          background: #3b82f6;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          flex-shrink: 0;
        }

        .selection-card {
          position: relative;
          display: flex;
          align-items: flex-start;
          gap: 16px;
          padding: 20px;
          background: #ffffff;
          border: 2px solid #e2e8f0;
          border-radius: 16px;
          cursor: pointer;
          text-align: left;
          transition: all 0.2s;
        }

        .selection-card:hover {
          border-color: #cbd5e1;
          background: #f8fafc;
        }

        .selection-card.selected {
          border-color: #3b82f6;
          background: #eff6ff;
        }

        .card-icon {
          width: 48px;
          height: 48px;
          background: #f1f5f9;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #64748b;
          flex-shrink: 0;
          transition: all 0.2s;
        }

        .selection-card.selected .card-icon {
          background: #3b82f6;
          color: white;
        }

        .card-content h4 {
          font-size: 15px;
          font-weight: 600;
          color: #0f172a;
          margin-bottom: 4px;
        }

        .card-content p {
          font-size: 13px;
          color: #64748b;
          line-height: 1.4;
        }

        .card-check {
          position: absolute;
          top: 12px;
          right: 12px;
          width: 24px;
          height: 24px;
          background: #3b82f6;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
        }

        /* Objective List */
        .objective-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .objective-item {
          position: relative;
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 16px 20px;
          background: #ffffff;
          border: 2px solid #e2e8f0;
          border-radius: 14px;
          cursor: pointer;
          text-align: left;
          transition: all 0.2s;
        }

        .objective-item:hover {
          border-color: #cbd5e1;
        }

        .objective-item.selected {
          border-color: #3b82f6;
          background: #eff6ff;
        }

        .objective-icon {
          width: 44px;
          height: 44px;
          background: #f1f5f9;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #64748b;
          flex-shrink: 0;
        }

        .objective-item.selected .objective-icon {
          background: #3b82f6;
          color: white;
        }

        .objective-content {
          flex: 1;
        }

        .objective-content h4 {
          font-size: 14px;
          font-weight: 600;
          color: #0f172a;
          margin-bottom: 2px;
        }

        .objective-content p {
          font-size: 12px;
          color: #64748b;
        }

        .result-badge {
          padding: 4px 10px;
          background: #f1f5f9;
          border-radius: 6px;
          font-size: 11px;
          font-weight: 500;
          color: #64748b;
        }

        .objective-item.selected .result-badge {
          background: #dbeafe;
          color: #3b82f6;
        }

        .objective-check {
          width: 24px;
          height: 24px;
          background: #3b82f6;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
        }

        /* Scope Sections */
        .scope-sections {
          display: flex;
          flex-direction: column;
          gap: 28px;
        }

        .scope-section h3 {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 14px;
          font-weight: 600;
          color: #334155;
          margin-bottom: 16px;
        }

        .section-header-toggle {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 16px;
        }

        .section-header-toggle h3 {
          margin-bottom: 0;
        }

        .toggle-switch {
          display: flex;
          align-items: center;
          gap: 10px;
          cursor: pointer;
        }

        .toggle-switch input {
          display: none;
        }

        .toggle-slider {
          position: relative;
          width: 44px;
          height: 24px;
          background: #e2e8f0;
          border-radius: 12px;
          transition: all 0.3s;
        }

        .toggle-slider::after {
          content: '';
          position: absolute;
          top: 3px;
          left: 3px;
          width: 18px;
          height: 18px;
          background: white;
          border-radius: 50%;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
          transition: all 0.3s;
        }

        .toggle-switch input:checked + .toggle-slider {
          background: linear-gradient(135deg, #3b82f6, #8b5cf6);
        }

        .toggle-switch input:checked + .toggle-slider::after {
          left: 23px;
        }

        .toggle-label {
          font-size: 12px;
          font-weight: 500;
          color: #64748b;
        }

        .toggle-switch input:checked ~ .toggle-label {
          color: #3b82f6;
        }

        .section-disabled-note {
          padding: 12px 16px;
          background: #f8fafc;
          border: 1px dashed #e2e8f0;
          border-radius: 10px;
          font-size: 13px;
          color: #94a3b8;
          text-align: center;
        }

        /* Checkbox Group */
        .checkbox-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .selection-counter {
          padding: 8px 12px;
          background: #f1f5f9;
          border-radius: 8px;
          font-size: 12px;
          color: #64748b;
          margin-bottom: 8px;
        }

        .selection-counter span {
          font-weight: 700;
          color: #3b82f6;
        }

        .checkbox-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 16px;
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 10px;
          cursor: pointer;
          transition: all 0.2s;
        }

        .checkbox-item:hover {
          border-color: #cbd5e1;
        }

        .checkbox-item.checked {
          border-color: #3b82f6;
          background: #eff6ff;
        }

        .checkbox-item.disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .checkbox-item input {
          display: none;
        }

        .checkbox-box {
          width: 20px;
          height: 20px;
          border: 2px solid #d1d5db;
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s;
          flex-shrink: 0;
        }

        .checkbox-item.checked .checkbox-box {
          background: #3b82f6;
          border-color: #3b82f6;
          color: white;
        }

        .checkbox-label {
          font-size: 14px;
          color: #334155;
        }

        /* Radio Group */
        .radio-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .radio-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 16px;
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 10px;
          cursor: pointer;
          transition: all 0.2s;
        }

        .radio-item:hover {
          border-color: #cbd5e1;
        }

        .radio-item.checked {
          border-color: #3b82f6;
          background: #eff6ff;
        }

        .radio-item input {
          display: none;
        }

        .radio-dot {
          width: 20px;
          height: 20px;
          border: 2px solid #d1d5db;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s;
          flex-shrink: 0;
        }

        .radio-item.checked .radio-dot {
          border-color: #3b82f6;
          border-width: 6px;
        }

        .radio-label {
          font-size: 14px;
          color: #334155;
        }

        /* Date Picker */
        .date-picker-row {
          display: flex;
          gap: 16px;
          margin-top: 16px;
          padding: 16px;
          background: #f8fafc;
          border-radius: 12px;
        }

        .date-input {
          flex: 1;
        }

        .date-input label {
          display: block;
          font-size: 12px;
          font-weight: 500;
          color: #64748b;
          margin-bottom: 6px;
        }

        .date-input input {
          width: 100%;
          padding: 10px 12px;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          font-size: 14px;
          color: #334155;
          background: #ffffff;
        }

        .date-input input:focus {
          outline: none;
          border-color: #3b82f6;
          box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
        }

        /* Segmentation */
        .segmentation-grid {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .segmentation-full {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .segment-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }

        .segment-row.single {
          grid-template-columns: 1fr;
          max-width: 50%;
        }

        .segment-card {
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 16px;
          padding: 20px;
        }

        .segment-header {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 16px;
          color: #64748b;
        }

        .segment-header h4 {
          font-size: 14px;
          font-weight: 600;
          color: #334155;
          flex: 1;
        }

        /* Dropdown */
        .dropdown-container {
          position: relative;
        }

        .dropdown-label {
          display: block;
          font-size: 12px;
          font-weight: 500;
          color: #64748b;
          margin-bottom: 6px;
        }

        .dropdown-trigger {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 12px 16px;
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 10px;
          font-size: 14px;
          color: #334155;
          cursor: pointer;
          transition: all 0.2s;
        }

        .dropdown-trigger:hover {
          border-color: #cbd5e1;
        }

        .dropdown-trigger svg {
          color: #64748b;
          transition: transform 0.2s;
        }

        .dropdown-trigger svg.rotated {
          transform: rotate(180deg);
        }

        .dropdown-menu {
          position: absolute;
          top: calc(100% + 4px);
          left: 0;
          right: 0;
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
          max-height: 240px;
          overflow-y: auto;
          z-index: 100;
          animation: dropdownOpen 0.2s ease;
        }

        @keyframes dropdownOpen {
          from {
            opacity: 0;
            transform: translateY(-8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .dropdown-counter {
          padding: 8px 12px;
          background: #f1f5f9;
          font-size: 11px;
          font-weight: 500;
          color: #64748b;
          border-bottom: 1px solid #e2e8f0;
        }

        .dropdown-item {
          display: flex;
          align-items: center;
          gap: 10px;
          width: 100%;
          padding: 10px 12px;
          background: none;
          border: none;
          font-size: 13px;
          color: #334155;
          cursor: pointer;
          text-align: left;
          transition: background 0.15s;
        }

        .dropdown-item:hover {
          background: #f8fafc;
        }

        .dropdown-item.selected {
          background: #eff6ff;
          color: #3b82f6;
        }

        .dropdown-item:disabled {
          opacity: 0.4;
          cursor: not-allowed;
        }

        .checkbox-indicator {
          width: 16px;
          height: 16px;
          border: 1.5px solid #d1d5db;
          border-radius: 4px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .dropdown-item.selected .checkbox-indicator {
          background: #3b82f6;
          border-color: #3b82f6;
          color: white;
        }

        /* Size Groups */
        .size-groups {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .size-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .group-label {
          font-size: 11px;
          font-weight: 500;
          color: #94a3b8;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .size-chips {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .size-chip {
          padding: 6px 12px;
          background: #f1f5f9;
          border: 1px solid transparent;
          border-radius: 8px;
          font-size: 12px;
          font-weight: 500;
          color: #64748b;
          cursor: pointer;
          transition: all 0.2s;
        }

        .size-chip:hover {
          background: #e2e8f0;
        }

        .size-chip.active {
          background: #eff6ff;
          border-color: #3b82f6;
          color: #3b82f6;
        }

        /* Company Size List */
        .company-size-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .company-size-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 14px 16px;
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 10px;
          cursor: pointer;
          transition: all 0.2s;
          text-align: left;
        }

        .company-size-item:hover {
          border-color: #cbd5e1;
          background: #f1f5f9;
        }

        .company-size-item.active {
          border-color: #3b82f6;
          background: #eff6ff;
        }

        .size-checkbox {
          width: 20px;
          height: 20px;
          border: 2px solid #d1d5db;
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          transition: all 0.2s;
        }

        .company-size-item.active .size-checkbox {
          background: #3b82f6;
          border-color: #3b82f6;
          color: white;
        }

        .size-info {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .size-label {
          font-size: 14px;
          font-weight: 600;
          color: #334155;
        }

        .size-description {
          font-size: 12px;
          color: #64748b;
        }

        /* Region */
        .region-dropdowns {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        /* Intent Sections */
        .intent-sections {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .intent-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }

        .intent-section-half h3 {
          font-size: 14px;
          font-weight: 600;
          color: #334155;
          margin-bottom: 12px;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .intent-section h3 {
          font-size: 14px;
          font-weight: 600;
          color: #334155;
          margin-bottom: 16px;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .max-badge {
          padding: 2px 8px;
          background: #fef3c7;
          border-radius: 4px;
          font-size: 10px;
          font-weight: 600;
          color: #d97706;
        }

        /* Service Chips */
        .service-chips {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .service-chip {
          padding: 8px 14px;
          background: #f1f5f9;
          border: 1px solid transparent;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 500;
          color: #64748b;
          cursor: pointer;
          transition: all 0.2s;
        }

        .service-chip:hover {
          background: #e2e8f0;
        }

        .service-chip.active {
          background: #eff6ff;
          border-color: #3b82f6;
          color: #3b82f6;
        }

        /* Help Type Cards */
        .help-type-cards {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 12px;
        }

        .help-type-card {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          padding: 20px 16px;
          background: #ffffff;
          border: 2px solid #e2e8f0;
          border-radius: 14px;
          cursor: pointer;
          transition: all 0.2s;
        }

        .help-type-card:hover {
          border-color: #cbd5e1;
        }

        .help-type-card.selected {
          border-color: #3b82f6;
          background: #eff6ff;
        }

        .help-icon {
          font-size: 28px;
        }

        .help-label {
          font-size: 12px;
          font-weight: 600;
          color: #334155;
          text-align: center;
        }

        .help-check {
          position: absolute;
          top: 8px;
          right: 8px;
          width: 20px;
          height: 20px;
          background: #3b82f6;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
        }

        /* Investment Options */
        .investment-options {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .investment-card {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 18px 20px;
          background: #ffffff;
          border: 2px solid #e2e8f0;
          border-radius: 14px;
          cursor: pointer;
          text-align: left;
          transition: all 0.2s;
        }

        .investment-card:hover {
          border-color: #cbd5e1;
        }

        .investment-card.selected {
          border-color: var(--accent-color);
          background: color-mix(in srgb, var(--accent-color) 8%, white);
        }

        .investment-radio {
          flex-shrink: 0;
        }

        .radio-outer {
          width: 22px;
          height: 22px;
          border: 2px solid #d1d5db;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s;
        }

        .investment-card.selected .radio-outer {
          border-color: var(--accent-color);
        }

        .radio-inner {
          width: 12px;
          height: 12px;
          background: var(--accent-color);
          border-radius: 50%;
        }

        .investment-content h4 {
          font-size: 14px;
          font-weight: 600;
          color: #0f172a;
          margin-bottom: 2px;
        }

        .investment-content p {
          font-size: 12px;
          color: #64748b;
        }

        /* Config Grid */
        .config-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
        }

        .config-card {
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 14px;
          padding: 20px;
        }

        .config-card.full-width {
          grid-column: span 2;
        }

        .config-card h4 {
          font-size: 13px;
          font-weight: 600;
          color: #334155;
          margin-bottom: 14px;
        }

        .config-options {
          display: flex;
          gap: 8px;
        }

        .config-btn {
          flex: 1;
          padding: 10px 16px;
          background: #f1f5f9;
          border: 1px solid transparent;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 500;
          color: #64748b;
          cursor: pointer;
          transition: all 0.2s;
        }

        .config-btn:hover {
          background: #e2e8f0;
        }

        .config-btn.active {
          background: #eff6ff;
          border-color: #3b82f6;
          color: #3b82f6;
        }

        .metric-options {
          display: flex;
          gap: 12px;
        }

        .metric-btn {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          padding: 16px;
          background: #f8fafc;
          border: 2px solid #e2e8f0;
          border-radius: 12px;
          cursor: pointer;
          transition: all 0.2s;
        }

        .metric-btn:hover {
          border-color: #cbd5e1;
        }

        .metric-btn.active {
          border-color: #3b82f6;
          background: #eff6ff;
        }

        .metric-icon {
          width: 36px;
          height: 36px;
          background: #e2e8f0;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 16px;
          font-weight: 700;
          color: #64748b;
        }

        .metric-btn.active .metric-icon {
          background: #3b82f6;
          color: white;
        }

        .metric-label {
          font-size: 12px;
          font-weight: 600;
          color: #334155;
        }

        /* Results Modal */
        .results-modal {
          max-height: none;
        }

        .results-grid {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 20px;
        }

        .results-chart {
          grid-row: span 2;
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 16px;
          padding: 20px;
        }

        .chart-header,
        .insights-header,
        .table-header {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 16px;
        }

        .chart-header h4,
        .insights-header h4,
        .table-header h4 {
          font-size: 14px;
          font-weight: 600;
          color: #334155;
        }

        .bar-chart {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .bar-row {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .bar-label {
          width: 120px;
          font-size: 12px;
          font-weight: 500;
          color: #64748b;
          text-align: right;
          flex-shrink: 0;
        }

        .bar-container {
          flex: 1;
          height: 28px;
          background: #f1f5f9;
          border-radius: 6px;
          overflow: hidden;
        }

        .bar-fill {
          height: 100%;
          background: linear-gradient(90deg, #3b82f6, #8b5cf6);
          border-radius: 6px;
          animation: barGrow 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          animation-fill-mode: both;
        }

        @keyframes barGrow {
          from {
            width: 0 !important;
          }
        }

        .bar-value {
          width: 40px;
          font-size: 13px;
          font-weight: 600;
          color: #334155;
        }

        .results-insights {
          background: linear-gradient(135deg, #eff6ff 0%, #e0e7ff 100%);
          border-radius: 16px;
          padding: 20px;
        }

        .insights-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .insight-item {
          display: flex;
          gap: 10px;
          padding: 12px;
          background: rgba(255, 255, 255, 0.7);
          border-radius: 10px;
        }

        .insight-icon {
          font-size: 18px;
          flex-shrink: 0;
        }

        .insight-item p {
          font-size: 12px;
          color: #334155;
          line-height: 1.5;
        }

        .results-table {
          grid-column: span 2;
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 16px;
          padding: 20px;
          overflow: hidden;
        }

        .results-table table {
          width: 100%;
          border-collapse: collapse;
        }

        .results-table th {
          padding: 10px 12px;
          text-align: left;
          font-size: 11px;
          font-weight: 600;
          color: #64748b;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          background: #f8fafc;
          border-bottom: 1px solid #e2e8f0;
        }

        .results-table td {
          padding: 12px;
          font-size: 13px;
          color: #334155;
          border-bottom: 1px solid #f1f5f9;
        }

        .results-table .rank {
          font-weight: 700;
          color: #94a3b8;
        }

        .results-table .positive {
          color: #10b981;
          font-weight: 600;
        }

        .results-table .negative {
          color: #ef4444;
          font-weight: 600;
        }

        /* Results Actions */
        .results-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin-top: 24px;
          padding-top: 20px;
          border-top: 1px solid #e2e8f0;
        }

        .action-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 16px;
          border-radius: 10px;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
        }

        .action-btn.primary {
          background: linear-gradient(135deg, #3b82f6, #8b5cf6);
          border: none;
          color: white;
        }

        .action-btn.primary:hover {
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(59, 130, 246, 0.4);
        }

        .action-btn.secondary {
          background: #ffffff;
          border: 1px solid #e2e8f0;
          color: #334155;
        }

        .action-btn.secondary:hover {
          background: #f8fafc;
          border-color: #cbd5e1;
        }

        /* Tooltip */
        .tooltip-wrapper {
          position: relative;
          display: inline-flex;
          cursor: help;
        }

        .tooltip-content {
          position: absolute;
          bottom: calc(100% + 8px);
          left: 50%;
          transform: translateX(-50%);
          padding: 8px 12px;
          background: #0f172a;
          color: white;
          font-size: 11px;
          border-radius: 6px;
          white-space: nowrap;
          opacity: 0;
          visibility: hidden;
          transition: all 0.2s;
          z-index: 200;
        }

        .tooltip-wrapper:hover .tooltip-content {
          opacity: 1;
          visibility: visible;
        }

        /* Footer */
        .wizard-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 20px 24px;
          border-top: 1px solid #e2e8f0;
          background: #ffffff;
        }

        .footer-left {
          display: flex;
          gap: 10px;
        }

        .footer-btn {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 10px 18px;
          border-radius: 10px;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
        }

        .footer-btn.cancel {
          background: none;
          border: none;
          color: #64748b;
        }

        .footer-btn.cancel:hover {
          color: #334155;
          background: #f1f5f9;
        }

        .footer-btn.back {
          background: #f1f5f9;
          border: none;
          color: #334155;
        }

        .footer-btn.back:hover {
          background: #e2e8f0;
        }

        .footer-btn.next {
          background: linear-gradient(135deg, #3b82f6, #8b5cf6);
          border: none;
          color: white;
        }

        .footer-btn.next:hover:not(:disabled) {
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(59, 130, 246, 0.4);
        }

        .footer-btn.next:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        /* Trigger Button */
        .wizard-trigger-container {
          display: flex;
          align-items: center;
          justify-content: center;
          min-height: 100vh;
          background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
        }

        .wizard-trigger {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 16px 28px;
          background: linear-gradient(135deg, #3b82f6, #8b5cf6);
          border: none;
          border-radius: 14px;
          font-family: 'DM Sans', sans-serif;
          font-size: 16px;
          font-weight: 600;
          color: white;
          cursor: pointer;
          box-shadow: 0 8px 32px rgba(59, 130, 246, 0.4);
          transition: all 0.3s;
        }

        .wizard-trigger:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 40px rgba(59, 130, 246, 0.5);
        }

        /* Responsive */
        @media (max-width: 768px) {
          .wizard-modal {
            max-height: 100vh;
            border-radius: 0;
          }

          .cards-grid {
            grid-template-columns: 1fr;
          }

          .help-type-cards {
            grid-template-columns: 1fr;
          }

          .config-grid {
            grid-template-columns: 1fr;
          }

          .config-card.full-width {
            grid-column: span 1;
          }

          .results-grid {
            grid-template-columns: 1fr;
          }

          .results-chart {
            grid-row: auto;
          }

          .results-table {
            grid-column: span 1;
            overflow-x: auto;
          }

          .stepper-dots {
            overflow-x: auto;
            padding-bottom: 8px;
          }

          .dot-label {
            display: none;
          }

          .intent-row {
            grid-template-columns: 1fr;
          }

          .segment-row {
            grid-template-columns: 1fr;
          }

          .segment-row.single {
            max-width: 100%;
          }

          .origin-chips {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="wizard-overlay">
        <div className="wizard-modal">
          {/* Top Bar */}
          <div className="wizard-top-bar">
            <div className="wizard-brand">
              <div className="brand-logo">
                <Layers size={20} />
              </div>
              <div className="brand-text">
                <h1>Community Lab Alliance</h1>
                <span>Análisis de Necesidades</span>
              </div>
            </div>
            <button className="close-btn" onClick={() => setIsOpen(false)}>
              <X size={18} />
            </button>
          </div>

          {/* Stepper */}
          <Stepper />

          {/* Body */}
          <div className="wizard-body">
            {renderStep()}
          </div>

          {/* Footer */}
          {currentStep < 4 && (
            <div className="wizard-footer">
              <div className="footer-left">
                <button className="footer-btn cancel" onClick={() => setIsOpen(false)}>
                  Cancelar
                </button>
              </div>
              <div className="footer-right" style={{ display: 'flex', gap: '10px' }}>
                {currentStep > 0 && (
                  <button className="footer-btn back" onClick={prevStep}>
                    <ChevronLeft size={16} />
                    Anterior
                  </button>
                )}
                <button 
                  className="footer-btn next" 
                  onClick={nextStep}
                  disabled={!canProceed()}
                >
                  {currentStep === 3 ? 'Ejecutar Análisis' : 'Siguiente'}
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default CommunityLabWizard;
