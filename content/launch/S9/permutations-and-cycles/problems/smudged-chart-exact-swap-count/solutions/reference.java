import java.io.*;
import java.util.*;

public class Main {
    // p[i] is given for i = 1..n (0 = smudged). Return 1 or 0 for each m.
    static int[] canFinish(int n, int[] p, int[] ms) {
        boolean[] used = new boolean[n + 1];
        boolean[] done = new boolean[n + 1];
        int holes = 0;
        for (int i = 1; i <= n; i++) {
            used[p[i]] = true;
            if (p[i] == 0) holes++;
        }
        for (int head = 1; head <= n; head++) {
            if (used[head]) continue;
            for (int at = head; at != 0; at = p[at]) done[at] = true;
        }
        int closed = 0;
        for (int start = 1; start <= n; start++) {
            if (done[start]) continue;
            for (int at = start; !done[at]; at = p[at]) {
                done[at] = true;  // viz: ring
            }
            closed++;
        }
        int least = n - closed - holes;
        int[] answer = new int[ms.length];
        for (int j = 0; j < ms.length; j++) {
            boolean ok = ms[j] >= least && (holes >= 2 || (ms[j] - least) % 2 == 0);
            answer[j] = ok ? 1 : 0;  // viz: ask
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        int[] p = new int[n + 1];
        int[] ms = new int[q];
        for (int i = 1; i <= n; i++) p[i] = in.nextInt();
        for (int j = 0; j < q; j++) ms[j] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int x : canFinish(n, p, ms)) out.append(x).append(' ');
        System.out.println(out.toString().trim());
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
