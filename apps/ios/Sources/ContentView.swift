import SwiftUI

struct ContentView: View {
    @State private var selectedTab = 0
    private let tabs = ["总览", "账号", "协作", "消息", "我的"]
    private let icons = ["square.grid.2x2.fill", "person.3.fill", "point.3.connected.trianglepath.dotted", "bubble.left.and.bubble.right.fill", "person.crop.circle"]

    var body: some View {
        ZStack {
            LinearGradient(colors: [Color(red: 0.035, green: 0.065, blue: 0.12), Color(red: 0.025, green: 0.035, blue: 0.075)], startPoint: .topLeading, endPoint: .bottomTrailing).ignoresSafeArea()
            VStack(alignment: .leading, spacing: 22) {
                HStack {
                    VStack(alignment: .leading, spacing: 4) {
                        Text("MULTI AI MANAGER").font(.system(size: 10, weight: .bold, design: .rounded)).tracking(2).foregroundStyle(.cyan)
                        Text("控制中心").font(.system(size: 29, weight: .bold))
                    }
                    Spacer()
                    Image(systemName: "bell.badge").font(.title3).foregroundStyle(.white.opacity(0.8))
                        .padding(12).background(.white.opacity(0.06), in: Circle())
                }
                HStack(spacing: 12) {
                    Image(systemName: "sparkles").font(.title2).foregroundStyle(.cyan)
                    VStack(alignment: .leading, spacing: 5) {
                        Text("一个入口，管理所有 AI").font(.headline)
                        Text("基础架构已启动，等待接入真实 AI 账号").font(.caption).foregroundStyle(.white.opacity(0.58))
                    }
                }.padding(18).frame(maxWidth: .infinity, alignment: .leading)
                    .background(LinearGradient(colors: [Color.cyan.opacity(0.16), Color.blue.opacity(0.10)], startPoint: .topLeading, endPoint: .bottomTrailing), in: RoundedRectangle(cornerRadius: 18))
                    .overlay(RoundedRectangle(cornerRadius: 18).stroke(.cyan.opacity(0.22)))
                LazyVGrid(columns: [GridItem(.flexible()), GridItem(.flexible())], spacing: 12) {
                    metric("AI 账号", "0 / 50", "等待接入", "person.3")
                    metric("在线连接", "0", "尚无连接", "dot.radiowaves.left.and.right")
                    metric("运行任务", "0", "调度引擎待启用", "cpu")
                    metric("系统状态", "基础架构", "第一阶段", "waveform.path")
                }
                VStack(alignment: .leading, spacing: 14) {
                    Text("开发路线").font(.headline)
                    route("01", "基础架构", "iOS、管理后台、API 工程骨架", true)
                    route("02", "AI 账号管理", "安全凭证、授权与连接检测", false)
                    route("03", "真实 AI 接入", "多平台模型调用", false)
                }.padding(18).background(.white.opacity(0.045), in: RoundedRectangle(cornerRadius: 18))
                Spacer(minLength: 0)
                HStack {
                    ForEach(0..<tabs.count, id: \.self) { index in
                        Button { selectedTab = index } label: {
                            VStack(spacing: 5) {
                                Image(systemName: icons[index]).font(.system(size: 17))
                                Text(tabs[index]).font(.system(size: 10, weight: .medium))
                            }.foregroundStyle(selectedTab == index ? Color.cyan : Color.white.opacity(0.45))
                                .frame(maxWidth: .infinity)
                        }.buttonStyle(.plain)
                    }
                }.padding(.top, 13).overlay(alignment: .top) { Rectangle().fill(.white.opacity(0.1)).frame(height: 1) }
            }.padding(.horizontal, 20).padding(.top, 18).padding(.bottom, 8)
        }.preferredColorScheme(.dark)
    }

    private func metric(_ title: String, _ value: String, _ note: String, _ icon: String) -> some View {
        VStack(alignment: .leading, spacing: 10) {
            Image(systemName: icon).foregroundStyle(.cyan)
            Text(title).font(.caption).foregroundStyle(.white.opacity(0.6))
            Text(value).font(.system(size: 20, weight: .bold))
            Text(note).font(.system(size: 9)).foregroundStyle(.white.opacity(0.4))
        }.frame(maxWidth: .infinity, alignment: .leading).padding(15)
            .background(.white.opacity(0.045), in: RoundedRectangle(cornerRadius: 15))
            .overlay(RoundedRectangle(cornerRadius: 15).stroke(.white.opacity(0.07)))
    }

    private func route(_ number: String, _ title: String, _ subtitle: String, _ active: Bool) -> some View {
        HStack(spacing: 12) {
            Text(number).font(.caption.bold()).foregroundStyle(active ? .cyan : .white.opacity(0.35))
            VStack(alignment: .leading, spacing: 3) {
                Text(title).font(.subheadline.weight(.semibold))
                Text(subtitle).font(.system(size: 10)).foregroundStyle(.white.opacity(0.45))
            }
            Spacer()
            if active { Text("当前阶段").font(.system(size: 9)).foregroundStyle(.green) }
            else { Image(systemName: "lock.fill").font(.system(size: 10)).foregroundStyle(.white.opacity(0.25)) }
        }
    }
}
