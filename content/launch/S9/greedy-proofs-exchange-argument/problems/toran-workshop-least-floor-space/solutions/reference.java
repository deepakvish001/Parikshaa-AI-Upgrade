import java.io.*;
import java.util.*;

public class Main {
    static long leastFloor(int[] parent, int[] s) {
        int n = s.length - 1;
        List<List<long[]>> kids = new ArrayList<>(n + 1);
        for (int i = 0; i <= n; i++) kids.add(new ArrayList<>());
        long answer = 0;
        for (int v = n; v >= 1; v--) {
            List<long[]> list = kids.get(v);
            list.sort((a, b) -> Long.compare(b[0] - b[1], a[0] - a[1]));
            long held = 0, high = 0;
            for (long[] c : list) {
                high = Math.max(high, held + c[0]);
                held += c[1];
            }
            long peak = Math.max(high, held + s[v]);  // viz: part
            if (v > 1) kids.get(parent[v]).add(new long[] {peak, s[v]});
            else answer = peak;
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] s = new int[n + 1], parent = new int[n + 1];
        for (int i = 1; i <= n; i++) s[i] = in.nextInt();
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        System.out.println(leastFloor(parent, s));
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
