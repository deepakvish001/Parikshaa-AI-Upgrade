import java.io.*;
import java.util.*;

public class Main {
    // sheets[i] = {x, y}. Return the area under at least k sheets.
    static long sheetArea(long[][] sheets, int k) {
        Arrays.sort(sheets, (a, b) -> Long.compare(b[0], a[0]));
        PriorityQueue<Long> top = new PriorityQueue<>();
        long area = 0;
        int n = sheets.length;
        for (int i = 0; i < n; i++) {
            top.add(sheets[i][1]);  // viz: add
            if (top.size() > k) top.poll();
            long left = i + 1 < n ? sheets[i + 1][0] : 0;
            if (top.size() == k) {
                area += (sheets[i][0] - left) * top.peek();  // viz: strip
            }
        }
        return area;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        long[][] sheets = new long[n][2];
        for (int i = 0; i < n; i++) {
            sheets[i][0] = in.nextLong();
            sheets[i][1] = in.nextLong();
        }
        System.out.println(sheetArea(sheets, k));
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
